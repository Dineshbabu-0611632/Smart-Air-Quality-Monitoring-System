// Air Pollution Monitoring System (ESP8266 + MQ-135 + I2C LCD)

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

#define MQ_PIN A0
#define BUZZER D5

LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  pinMode(BUZZER, OUTPUT);
  digitalWrite(BUZZER, LOW);

  Wire.begin(D2, D1);   // SDA, SCL for ESP8266
  lcd.init();
  lcd.backlight();

  lcd.setCursor(0, 0);
  lcd.print("Air Pollution");
  lcd.setCursor(0, 1);
  lcd.print("Monitoring");
  delay(2000);
  lcd.clear();
}

void loop() {
  int mqValue = analogRead(MQ_PIN);

  lcd.setCursor(0, 0);
  lcd.print("AQ Level:     ");
  lcd.setCursor(10, 0);
  lcd.print(mqValue);

  lcd.setCursor(0, 1);
  if (mqValue < 300) {
    lcd.print("Status: GOOD ");
    digitalWrite(BUZZER, LOW);
  } 
  else if (mqValue < 600) {
    lcd.print("Status: MOD  ");
    digitalWrite(BUZZER, LOW);
  } 
  else {
    lcd.print("Status: BAD  ");
    digitalWrite(BUZZER, HIGH);
  }

  delay(1000);
}