%% nn04_spring_regression.m
% پروژه ۲: داده مهندسی ساده — منحنی نیرو–جابه‌جایی یک فنر غیرخطی (Duffing)
% 11 اندازه‌گیری آزمایشگاهی (با نویز)  →  شبکه 1-6-1  →  پیش‌بینی نقاط جدید
% نکات کلیدی: نرمال‌سازی ورودی/خروجی، خروجی خطی، MSE، داده تست جدا
clear; clc; close all;

%% 1) داده آزمایش (x: جابه‌جایی mm ، F: نیرو N)
x = [-2.0 -1.6 -1.2 -0.8 -0.4 0.0 0.4 0.8 1.2 1.6 2.0];
F = [-8.00 -5.16 -3.35 -2.12 -0.97 -0.30 0.85 2.26 3.12 5.06 8.15];
% داده تست (هرگز در آموزش دیده نمی‌شود) — از مدل واقعی F = 2x + 0.5x^3
xTest = [-1.7 -0.9 0.3 1.1 1.9];
FTest = 2*xTest + 0.5*xTest.^3;

%% 2) نرمال‌سازی (z-score) — پارامترها فقط از داده آموزش
mx = mean(x);  sx = std(x);      % std در MATLAB با N−1
mF = mean(F);  sF = std(F);
Xn = (x - mx) / sx;              % 1 x N
Tn = (F - mF) / sF;              % 1 x N
N  = numel(x);

%% 3) شبکه 1-6-1 با tanh (وزن اولیه ثابت برای تکرارپذیری)
W1 = [0.8; -0.6; 0.4; -0.9; 0.5; 0.3];     % 6 x 1
b1 = [0.2; -0.1; 0.3; 0.0; -0.4; 0.1];     % 6 x 1
W2 = [0.3 -0.2 0.5 -0.4 0.1 0.2];          % 1 x 6
b2 = 0;
eta = 0.1;  epochs = 20000;  Lhist = zeros(epochs,1);

%% 4) آموزش
for ep = 1:epochs
    A1 = tanh(W1*Xn + b1);          % 6 x N
    Y  = W2*A1 + b2;                % 1 x N   ← خروجی خطی برای رگرسیون
    E  = Y - Tn;
    Lhist(ep) = mean(E.^2);         % MSE

    dY  = 2*E / N;
    dW2 = dY*A1';            db2 = sum(dY, 2);
    dZ1 = (W2'*dY) .* (1 - A1.^2);
    dW1 = dZ1*Xn';           db1 = sum(dZ1, 2);

    W1 = W1 - eta*dW1;  b1 = b1 - eta*db1;
    W2 = W2 - eta*dW2;  b2 = b2 - eta*db2;
end
fprintf('final normalized MSE = %.6f\n', Lhist(end));    % ≈ 0.000935

%% 5) پیش‌بینی (یادتان نرود: برگرداندن از حالت نرمال)
predict = @(xx) (W2*tanh(W1*((xx - mx)/sx) + b1) + b2) * sF + mF;
Fhat = predict(xTest);
rmseNN = sqrt(mean((Fhat - FTest).^2));
p3 = polyfit(x, F, 3);                    % مقایسه با برازش چندجمله‌ای درجه ۳
rmseP3 = sqrt(mean((polyval(p3, xTest) - FTest).^2));
fprintf('Test RMSE: neural net = %.4f N   |   cubic polyfit = %.4f N\n', rmseNN, rmseP3);
% انتظار: حدود 0.089 و 0.075 — شبکه عصبی جادو نیست؛ وقتی شکل مدل را می‌دانیم،
% مدل فیزیکی/چندجمله‌ای ساده‌تر هم عالی است. مزیت شبکه وقتی است که شکل را نمی‌دانیم.

%% 6) نمودار
xx = linspace(-2.2, 2.2, 300);
figure('Color','w');
subplot(1,2,1);
plot(x, F, 'ko', 'MarkerFaceColor','y', 'MarkerSize',8); hold on;
plot(xx, predict(xx), 'b-', 'LineWidth', 2);
plot(xx, polyval(p3, xx), 'r--', 'LineWidth', 1.4);
plot(xTest, FTest, 'gs', 'MarkerFaceColor','g', 'MarkerSize',8);
legend('train data','MLP 1-6-1','cubic polyfit','test (true)','Location','northwest');
xlabel('displacement x [mm]'); ylabel('force F [N]'); grid on;
title('Nonlinear spring');
subplot(1,2,2); semilogy(Lhist,'LineWidth',1.6); grid on;
xlabel('epoch'); ylabel('MSE (normalized)'); title('Training loss');
