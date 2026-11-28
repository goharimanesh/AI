%% nn05_mlp_general.m
% MLP عمومی «از صفر» برای هر تعداد لایه — نسخه‌ای که دانشجو می‌تواند
% برای پروژه خودش تغییر دهد. فقط MATLAB پایه (R2016b به بعد) لازم است.
%   * تعداد لایه/نورون دلخواه            cfg.layers = [2 8 8 1]
%   * فعال‌سازی پنهان: tanh / relu / sigmoid
%   * خروجی: sigmoid + BCE (طبقه‌بندی)   یا   linear + MSE (رگرسیون)
%   * بهینه‌ساز: gd / momentum / adam  +  mini-batch  +  L2
%   * بررسی گرادیان خودکار قبل از آموزش
clear; clc; close all;
rng(1);                                  % تکرارپذیری

%% 1) داده: دو حلقه هم‌مرکز (خطی جداپذیر نیست)
n  = 300;
r  = [0.6*rand(1,n/2), 1.1 + 0.5*rand(1,n/2)];
th = 2*pi*rand(1,n);
X  = [r.*cos(th); r.*sin(th)] + 0.05*randn(2,n);     % 2 x n
T  = [ones(1,n/2), zeros(1,n/2)];                     % 1 x n  (1 = حلقه داخلی)
idx = randperm(n);  ntr = round(0.7*n);
Xtr = X(:,idx(1:ntr));      Ttr = T(:,idx(1:ntr));
Xte = X(:,idx(ntr+1:end));  Tte = T(:,idx(ntr+1:end));

%% 2) تنظیمات — اینجا را تغییر دهید
cfg.layers = [2 8 8 1];
cfg.act    = 'tanh';       % 'tanh' | 'relu' | 'sigmoid'
cfg.out    = 'sigmoid';    % 'sigmoid' (BCE) | 'linear' (MSE)
cfg.opt    = 'adam';       % 'gd' | 'momentum' | 'adam'
cfg.eta    = 0.01;
cfg.epochs = 600;
cfg.batch  = 32;
cfg.lambda = 1e-4;         % L2

net = nnInit(cfg.layers, cfg.act);
fprintf('parameters: %d\n', nnCount(net));

%% 3) بررسی گرادیان روی ۵ نمونه (قبل از هر آموزش جدی!)
relErr = nnGradCheck(net, Xtr(:,1:5), Ttr(:,1:5), cfg);
fprintf('gradient check relative error = %.2e  (should be < 1e-6)\n', relErr);

%% 4) آموزش با mini-batch
st = optInit(net);
Ltr = zeros(cfg.epochs,1);  Lte = Ltr;
for ep = 1:cfg.epochs
    p = randperm(ntr);
    for s = 1:cfg.batch:ntr
        id = p(s : min(s+cfg.batch-1, ntr));
        g  = nnBackward(net, Xtr(:,id), Ttr(:,id), cfg, cfg.lambda);
        [net, st] = optStep(net, g, st, cfg);
    end
    [~, Ltr(ep)] = nnBackward(net, Xtr, Ttr, cfg, 0);
    [~, Lte(ep)] = nnBackward(net, Xte, Tte, cfg, 0);
end
acc = @(Xs,Ts) mean( (nnPredict(net,Xs,cfg) > 0.5) == Ts );
fprintf('train acc = %.1f%%   test acc = %.1f%%\n', 100*acc(Xtr,Ttr), 100*acc(Xte,Tte));

%% 5) نمودار
figure('Color','w','Position',[100 100 1000 420]);
subplot(1,2,1); semilogy(Ltr,'LineWidth',1.6); hold on; semilogy(Lte,'LineWidth',1.6);
legend('train','test'); grid on; xlabel('epoch'); ylabel('loss'); title('Learning curves');
subplot(1,2,2);
[g1,g2] = meshgrid(linspace(-2,2,200));
P = nnPredict(net, [g1(:)'; g2(:)'], cfg);
contourf(g1,g2,reshape(P,size(g1)),20,'LineColor','none'); hold on; colorbar;
contour(g1,g2,reshape(P,size(g1)),[0.5 0.5],'k','LineWidth',2);
scatter(Xtr(1,:),Xtr(2,:),25,Ttr,'filled','MarkerEdgeColor','k');
axis equal tight; title(sprintf('%s  %s  [%s]', cfg.opt, cfg.act, num2str(cfg.layers)));

%% ======================== توابع محلی ========================
function net = nnInit(sizes, act)
    L = numel(sizes) - 1;
    net.W = cell(1,L);  net.b = cell(1,L);
    for l = 1:L
        nin = sizes(l);  nout = sizes(l+1);
        if strcmp(act,'relu') && l < L
            s = sqrt(2/nin);              % He
        else
            s = sqrt(2/(nin + nout));     % Xavier/Glorot
        end
        net.W{l} = randn(nout, nin) * s;
        net.b{l} = zeros(nout, 1);
    end
end

function c = nnCount(net)
    c = sum(cellfun(@numel, net.W)) + sum(cellfun(@numel, net.b));
end

function a = actF(z, kind)
    switch kind
        case 'tanh',    a = tanh(z);
        case 'relu',    a = max(0, z);
        case 'sigmoid', a = 1 ./ (1 + exp(-z));
        case 'linear',  a = z;
    end
end

function d = actD(z, a, kind)          % مشتق فعال‌سازی
    switch kind
        case 'tanh',    d = 1 - a.^2;
        case 'relu',    d = double(z > 0);
        case 'sigmoid', d = a .* (1 - a);
        case 'linear',  d = ones(size(z));
    end
end

function [A, Z] = nnForward(net, X, cfg)
    L = numel(net.W);  A = cell(1, L+1);  Z = cell(1, L);  A{1} = X;
    for l = 1:L
        Z{l} = net.W{l}*A{l} + net.b{l};
        if l < L, A{l+1} = actF(Z{l}, cfg.act);
        else,     A{l+1} = actF(Z{l}, cfg.out);  end
    end
end

function Y = nnPredict(net, X, cfg)
    A = nnForward(net, X, cfg);  Y = A{end};
end

function [g, loss] = nnBackward(net, X, T, cfg, lambda)
    [A, Z] = nnForward(net, X, cfg);
    L = numel(net.W);  N = size(X, 2);  Y = A{end};
    if strcmp(cfg.out, 'sigmoid')
        Yc   = min(max(Y, 1e-12), 1 - 1e-12);
        loss = -mean(T.*log(Yc) + (1-T).*log(1-Yc));
        D    = (Y - T) / N;                         % δ خروجی
    else
        loss = mean(sum((Y - T).^2, 1));
        D    = 2*(Y - T) / N;
    end
    loss = loss + lambda * sum(cellfun(@(w) sum(w(:).^2), net.W));
    g.W = cell(1,L);  g.b = cell(1,L);
    for l = L:-1:1
        g.W{l} = D*A{l}' + 2*lambda*net.W{l};
        g.b{l} = sum(D, 2);
        if l > 1
            D = (net.W{l}'*D) .* actD(Z{l-1}, A{l}, cfg.act);   % پس‌انتشار δ
        end
    end
end

function st = optInit(net)
    z = @(c) cellfun(@(w) zeros(size(w)), c, 'UniformOutput', false);
    st.t = 0;  st.mW = z(net.W);  st.mb = z(net.b);  st.vW = z(net.W);  st.vb = z(net.b);
end

function [net, st] = optStep(net, g, st, cfg)
    L = numel(net.W);  st.t = st.t + 1;
    for l = 1:L
        switch cfg.opt
            case 'gd'
                net.W{l} = net.W{l} - cfg.eta*g.W{l};
                net.b{l} = net.b{l} - cfg.eta*g.b{l};
            case 'momentum'
                st.mW{l} = 0.9*st.mW{l} + g.W{l};   st.mb{l} = 0.9*st.mb{l} + g.b{l};
                net.W{l} = net.W{l} - cfg.eta*st.mW{l};
                net.b{l} = net.b{l} - cfg.eta*st.mb{l};
            case 'adam'
                b1 = 0.9; b2 = 0.999; e = 1e-8;
                st.mW{l} = b1*st.mW{l} + (1-b1)*g.W{l};   st.vW{l} = b2*st.vW{l} + (1-b2)*g.W{l}.^2;
                st.mb{l} = b1*st.mb{l} + (1-b1)*g.b{l};   st.vb{l} = b2*st.vb{l} + (1-b2)*g.b{l}.^2;
                c1 = 1 - b1^st.t;  c2 = 1 - b2^st.t;
                net.W{l} = net.W{l} - cfg.eta*(st.mW{l}/c1) ./ (sqrt(st.vW{l}/c2) + e);
                net.b{l} = net.b{l} - cfg.eta*(st.mb{l}/c1) ./ (sqrt(st.vb{l}/c2) + e);
        end
    end
end

function relErr = nnGradCheck(net, X, T, cfg)
    g = nnBackward(net, X, T, cfg, 0);
    ga = []; gn = []; h = 1e-5;
    for l = 1:numel(net.W)
        for k = 1:numel(net.W{l})
            np = net; nm = net;
            np.W{l}(k) = np.W{l}(k) + h;   nm.W{l}(k) = nm.W{l}(k) - h;
            [~, Lp] = nnBackward(np, X, T, cfg, 0);  [~, Lm] = nnBackward(nm, X, T, cfg, 0);
            ga(end+1) = g.W{l}(k);  gn(end+1) = (Lp - Lm)/(2*h); %#ok<AGROW>
        end
    end
    relErr = norm(ga - gn) / max(1e-12, norm(ga) + norm(gn));
end
