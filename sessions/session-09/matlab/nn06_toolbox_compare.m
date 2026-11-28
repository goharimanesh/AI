%% nn06_toolbox_compare.m
% بعد از اینکه شبکه را «از صفر» نوشتید، حالا ببینید جعبه‌ابزار همان کار را
% چطور انجام می‌دهد. (Deep Learning Toolbox لازم است)
% نکته مهم: قرارداد ابعاد در دو API فرق می‌کند!
%   fitnet/patternnet/feedforwardnet :  هر «ستون» یک نمونه (مثل کد ما)
%   trainnet + featureInputLayer       :  هر «سطر» یک نمونه
clear; clc; close all;

x = [-2.0 -1.6 -1.2 -0.8 -0.4 0.0 0.4 0.8 1.2 1.6 2.0];
F = [-8.00 -5.16 -3.35 -2.12 -0.97 -0.30 0.85 2.26 3.12 5.06 8.15];

%% الف) API کلاسیک: fitnet (رگرسیون) — هر ستون یک نمونه
net = fitnet(6, 'trainlm');            % یک لایه پنهان 6 نورونی، Levenberg–Marquardt
net.divideFcn = 'dividetrain';         % فقط 11 داده داریم؛ همه برای آموزش
net.trainParam.showWindow = false;
net = train(net, x, F);
fprintf('fitnet:   F(1.1) = %.3f   (true %.3f)\n', net(1.1), 2*1.1 + 0.5*1.1^3);
% fitnet نرمال‌سازی mapminmax را خودش انجام می‌دهد — همان کاری که ما دستی کردیم.
% view(net)   ← نمودار معماری

%% ب) API جدید (R2023b+): trainnet — هر سطر یک نمونه
if exist('trainnet', 'file')
    layers = [ featureInputLayer(1, 'Normalization', 'zscore')
               fullyConnectedLayer(6)
               tanhLayer
               fullyConnectedLayer(1) ];
    opts = trainingOptions('adam', 'MaxEpochs', 3000, 'InitialLearnRate', 0.01, ...
                           'MiniBatchSize', 11, 'Verbose', false, 'Plots', 'none');
    Fn  = (F' - mean(F)) / std(F);                 % هدف را خودمان نرمال می‌کنیم
    dl  = trainnet(x', Fn, layers, 'mse', opts);   % x' : 11 x 1
    if exist('minibatchpredict', 'file')                 % R2024a+
        yn = minibatchpredict(dl, 1.1);
    else                                                 % R2023b
        yn = extractdata(predict(dl, dlarray(1.1, 'CB')));
    end
    yhat = yn * std(F) + mean(F);
    fprintf('trainnet: F(1.1) = %.3f\n', yhat);
else
    disp('trainnet requires R2023b or newer — skipped.');
end

%% ج) XOR با patternnet (طبقه‌بندی)
X = [0 0 1 1; 0 1 0 1];
T = [0 1 1 0;                 % کلاس «1»   ← patternnet خروجی softmax دارد،
     1 0 0 1];                % کلاس «0»     پس هدف باید one-hot باشد
pn = patternnet(4);  pn.divideFcn = 'dividetrain';  pn.trainParam.showWindow = false;
pn = train(pn, X, T);
disp('patternnet XOR (class index, 1 = XOR true):'); disp(vec2ind(pn(X)));
