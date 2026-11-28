%% nn03_xor_from_scratch.m
% پروژه ۱: آموزش شبکه 2-4-1 روی XOR «از صفر» — فقط با ضرب ماتریس
% لایه پنهان: tanh    خروجی: sigmoid    خطا: Binary Cross-Entropy
% وزن‌های اولیه عمداً «ثابت» نوشته شده‌اند تا نتیجه شما دقیقاً با
% نتیجه کلاس (و شبیه‌ساز مرورگر) یکسان باشد.
clear; clc; close all;

%% 1) داده — هر ستون یک نمونه
X = [0 0 1 1;          % x1
     0 1 0 1];         % x2      → X : 2 x 4
T = [0 1 1 0];         %          → T : 1 x 4
N = size(X, 2);

%% 2) معماری و مقداردهی اولیه
W1 = [ 0.5 -0.4;
       0.3  0.8;
      -0.6  0.2;
       0.7 -0.5];                 % 4 x 2
b1 = [0.1; -0.2; 0.05; 0];        % 4 x 1
W2 = [0.6 -0.3 0.4 -0.5];         % 1 x 4
b2 = 0;                           % 1 x 1
% (برای شبکه‌های بزرگ‌تر:  W1 = randn(4,2)*sqrt(2/(2+4));  ← Xavier)

eta    = 0.5;      % نرخ یادگیری
epochs = 5000;
sig    = @(z) 1 ./ (1 + exp(-z));
Lhist  = zeros(epochs, 1);

%% 3) حلقه آموزش (Full-batch Gradient Descent)
for ep = 1:epochs
    % ---- Forward ----
    Z1 = W1*X + b1;          % 4 x N   (b1 خودکار در N ستون تکرار می‌شود)
    A1 = tanh(Z1);           % 4 x N
    Z2 = W2*A1 + b2;         % 1 x N
    Y  = sig(Z2);            % 1 x N

    % ---- Loss (BCE) ----
    Lhist(ep) = -mean( T.*log(Y) + (1-T).*log(1-Y) );

    % ---- Backward ----
    dZ2 = (Y - T) / N;                 % sigmoid + BCE  →  ŷ − t
    dW2 = dZ2 * A1';                   % 1 x 4
    db2 = sum(dZ2, 2);                 % 1 x 1
    dZ1 = (W2' * dZ2) .* (1 - A1.^2);  % 4 x N   (tanh' = 1 − tanh²)
    dW1 = dZ1 * X';                    % 4 x 2
    db1 = sum(dZ1, 2);                 % 4 x 1

    % ---- Update ----
    W1 = W1 - eta*dW1;   b1 = b1 - eta*db1;
    W2 = W2 - eta*dW2;   b2 = b2 - eta*db2;

    if mod(ep, 1000) == 0 || ep == 1
        fprintf('epoch %5d   loss = %.5f\n', ep, Lhist(ep));
    end
end
disp('Outputs for (0,0) (0,1) (1,0) (1,1):');  disp(round(Y, 4));
% انتظار: loss اول = 0.7018 ، در دوره 5000 ≈ 0.0009 و خروجی ≈ [0 1 1 0]

%% 4) نمودارها
figure('Name','XOR — from scratch','Color','w');
subplot(1,2,1);
semilogy(Lhist, 'LineWidth', 1.8); grid on;
xlabel('epoch'); ylabel('BCE loss'); title('Loss curve');

subplot(1,2,2);
[g1, g2] = meshgrid(linspace(-0.5,1.5,201));
G  = [g1(:)'; g2(:)'];                         % 2 x 40401
P  = sig(W2*tanh(W1*G + b1) + b2);
contourf(g1, g2, reshape(P, size(g1)), 20, 'LineColor','none'); hold on;
contour(g1, g2, reshape(P, size(g1)), [0.5 0.5], 'k', 'LineWidth', 2);
scatter(X(1,:), X(2,:), 120, T, 'filled', 'MarkerEdgeColor','k');
colorbar; axis equal tight; title('Decision boundary (p = 0.5)');
xlabel('x_1'); ylabel('x_2');

%% 5) نمایش لایه پنهان: XOR در فضای (h) خطی جداپذیر شده است
H = tanh(W1*X + b1);
disp('Hidden representation (each column = one sample):'); disp(round(H, 3));
