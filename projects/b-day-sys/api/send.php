<?php
// Разрешаем запросы с вашего сайта (чтобы не было ошибок CORS при локальной разработке)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Настройки почты
$to = "slavapancir@gmail.com"; // Куда отправлять
$subject = "Новое пожелание с сайта 'Путь Славы'";

// Проверяем, что запрос пришел методом POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => 0, "error" => "Метод не разрешен. Используйте POST."]);
    exit;
}

// Получаем данные из формы
$name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : 'Друг';
$message = isset($_POST['message']) ? strip_tags(trim($_POST['message'])) : '';

// Проверка на пустоту
if (empty($message)) {
    http_response_code(400);
    echo json_encode(["success" => 0, "error" => "Сообщение не может быть пустым"]);
    exit;
}

// Формируем тело письма
$email_body = "Вы получили новое пожелание!\n\n";
$email_body .= "От кого: " . $name . "\n";
$email_body .= "Сообщение:\n" . $message . "\n";

// Заголовки (чтобы письмо не попало в спам и правильно кодировалось)
$headers = "From: no-reply@your-domain.ru\r\n";
$headers .= "Reply-To: no-reply@your-domain.ru\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";

// Отправляем письмо
// ВАЖНО: Замените your-domain.ru на ваш реальный домен при загрузке на хостинг!
$mail_sent = mail($to, "=?UTF-8?B?".base64_encode($subject)."?=", $email_body, $headers);

if ($mail_sent) {
    // Возвращаем успех, чтобы AJAX понял, что всё ок
    echo json_encode(["success" => 1]);
} else {
    // Если почта не ушла
    http_response_code(500);
    echo json_encode(["success" => 0, "error" => "Ошибка при отправке письма на сервере"]);
}
?>