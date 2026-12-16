<?php
// api/send.php — приём заявок с формы SOUNDAP

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// только POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => 0, 'error' => 'Method not allowed']);
    exit;
}

// настройки
$to      = 'artketrin@gmail.com';
$from    = 'noreply@ketrena.ru';
$subject = 'Новая заявка с сайта SOUNDAP';

// данные
$name     = trim($_POST['name'] ?? '');
$phone    = trim($_POST['phone'] ?? '');
$email    = trim($_POST['email'] ?? '');
$formName = trim($_POST['form_name'] ?? 'Заявка');
$privacy  = isset($_POST['privacy']) ? 'Да' : 'Нет';

// валидация
if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['success' => 0, 'error' => 'Заполните имя и телефон']);
    exit;
}

// honeypot
if (!empty($_POST['botcheck'])) {
    echo json_encode(['success' => 1]);
    exit;
}

// письмо
$body  = "Новая заявка с сайта SOUNDAP\n\n";
$body .= "Форма: $formName\n";
$body .= "Имя: $name\n";
$body .= "Телефон: $phone\n";
$body .= "Email: " . ($email ?: 'не указан') . "\n";
$body .= "Согласие на обработку ПД: $privacy\n";
$body .= "Дата: " . date('d.m.Y H:i:s') . "\n";
$body .= "IP: " . ($_SERVER['REMOTE_ADDR'] ?? 'неизвестен') . "\n";
$body .= "User-Agent: " . ($_SERVER['HTTP_USER_AGENT'] ?? 'неизвестен') . "\n";

// заголовки
$headers  = "From: SOUNDAP <$from>\r\n";
$headers .= "Reply-To: " . ($email ?: $from) . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

// отправка
$sent = mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => 1]);
} else {
    http_response_code(500);
    echo json_encode(['success' => 0, 'error' => 'Не удалось отправить письмо']);
}