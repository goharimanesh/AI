%% nn02_gradient_check.m
% بررسی گرادیان: آیا Backprop ما درست است؟
% ایده: مشتق عددی مرکزی   dL/dθ ≈ [L(θ+ε) − L(θ−ε)] / (2ε)
% را با مشتق تحلیلی Backprop مقایسه می‌کنیم. خطای نسبی باید < 1e-6 باشد.
% این مهم‌ترین ابزار اشکال‌زدایی وقتی شبکه را «از صفر» می‌نویسید.
clear; clc;

sig = @(z) 1 ./ (1 + exp(-z));
x = [1; 0];  t = 1;

% همه پارامترها در یک بردار ستونی theta (برای اینکه حلقه ساده شود)
W1 = [0.5 -0.4; 0.3 0.8];  b1 = [0.1; -0.2];
W2 = [0.7 -0.6];           b2 = 0.05;
theta = [W1(:); b1; W2(:); b2];          % 4 + 2 + 2 + 1 = 9 پارامتر

lossFn = @(th) lossOf(th, x, t, sig);

% ---- گرادیان تحلیلی (Backprop) ----
gBP = backpropGrad(theta, x, t, sig);

% ---- گرادیان عددی ----
eps_ = 1e-5;
gNum = zeros(size(theta));
for k = 1:numel(theta)
    e = zeros(size(theta));  e(k) = eps_;
    gNum(k) = (lossFn(theta + e) - lossFn(theta - e)) / (2*eps_);
end

names = {'W1(1,1)','W1(2,1)','W1(1,2)','W1(2,2)','b1(1)','b1(2)','W2(1)','W2(2)','b2'};
fprintf('%-9s %14s %14s %12s\n','param','backprop','numeric','rel.err');
for k = 1:numel(theta)
    re = abs(gBP(k)-gNum(k)) / max(1e-12, abs(gBP(k))+abs(gNum(k)));
    fprintf('%-9s %14.8f %14.8f %12.2e\n', names{k}, gBP(k), gNum(k), re);
end
relErr = norm(gBP - gNum) / max(1e-12, norm(gBP) + norm(gNum));
fprintf('\nTotal relative error = %.2e  ->  %s\n', relErr, ...
        ternary(relErr < 1e-6, 'backprop is CORRECT', 'BUG somewhere in backprop!'));

% تمرین: در تابع backpropGrad عامل a1.*(1-a1) را حذف کنید و دوباره اجرا کنید.

%% ===================== توابع محلی =====================
function [W1,b1,W2,b2] = unpack(th)
    W1 = reshape(th(1:4), 2, 2);  b1 = th(5:6);
    W2 = reshape(th(7:8), 1, 2);  b2 = th(9);
end

function L = lossOf(th, x, t, sig)
    [W1,b1,W2,b2] = unpack(th);
    y = sig(W2*sig(W1*x + b1) + b2);
    L = 0.5*(y - t)^2;
end

function g = backpropGrad(th, x, t, sig)
    [W1,b1,W2,b2] = unpack(th);
    a1 = sig(W1*x + b1);   y = sig(W2*a1 + b2);
    d2 = (y - t) * y*(1 - y);
    d1 = (W2' * d2) .* a1 .* (1 - a1);
    gW1 = d1 * x';  gW2 = d2 * a1';
    g = [gW1(:); d1; gW2(:); d2];
end

function out = ternary(c, a, b)
    if c, out = a; else, out = b; end
end
