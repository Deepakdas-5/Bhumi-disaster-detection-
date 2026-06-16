#include <WiFi.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <MPU6050.h>

MPU6050 mpu;

// WiFi credentials
const char* ssid = "bhumi";
const char* password = "bhumi1234";

// Firestore URL
String url = "https://firestore.googleapis.com/v1/projects/bhumi-1e174/databases/(default)/documents/sensorData/latest";

// Pins
#define WATER_SENSOR 34
#define VIBRATION_SENSOR 27

int waterValue;
int vibrationValue;

// ✅ Function to get stable water reading
int readWater() {
  int sum = 0;
  for (int i = 0; i < 20; i++) {
    sum += analogRead(WATER_SENSOR);
    delay(5);
  }
  return sum / 20;
}

void setup() {

  Serial.begin(115200);

  // ✅ Fix ADC range issue
  analogSetAttenuation(ADC_11db);

  Wire.begin(21, 22);

  pinMode(WATER_SENSOR, INPUT);
  pinMode(VIBRATION_SENSOR, INPUT);

  // WiFi connect
  Serial.println("Connecting to WiFi...");
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nWiFi Connected!");

  // MPU6050
  Serial.println("Initializing MPU6050...");
  mpu.initialize();

  if (mpu.testConnection()) {
    Serial.println("MPU6050 Connected!");
  } else {
    Serial.println("MPU6050 Connection Failed!");
  }

  Serial.println("System Started");
}

void loop() {

  int16_t ax, ay, az;
  mpu.getAcceleration(&ax, &ay, &az);

  // ✅ Stable readings
  waterValue = readWater();
  vibrationValue = digitalRead(VIBRATION_SENSOR);

  int alertLevel = 0;
  String message = "Normal";

  Serial.println("\n------------ SENSOR DATA ------------");

  Serial.print("Water Level: ");
  Serial.println(waterValue);

  Serial.print("Vibration: ");
  Serial.println(vibrationValue);

  Serial.print("AX: "); Serial.print(ax);
  Serial.print(" AY: "); Serial.print(ay);
  Serial.print(" AZ: "); Serial.println(az);

  // ✅ Logic (adjust after testing)
  if (waterValue > 1500) {
    alertLevel = 2;
    message = "FLOOD WARNING!";
  }

  if (vibrationValue == HIGH || abs(ax) > 6000 || abs(ay) > 6000) {
    alertLevel = 3;
    message = "EARTHQUAKE DETECTED!";
  }

  Serial.print("Alert: ");
  Serial.println(message);

  // ✅ Send to Firebase
  if (WiFi.status() == WL_CONNECTED) {

    HTTPClient http;
    http.begin(url);
    http.addHeader("Content-Type", "application/json");

    String jsonData = "{ \"fields\": {"
                      "\"waterLevel\": {\"integerValue\": \"" + String(waterValue) + "\"},"
                      "\"vibration\": {\"integerValue\": \"" + String(vibrationValue) + "\"},"
                      "\"ax\": {\"integerValue\": \"" + String(ax) + "\"},"
                      "\"ay\": {\"integerValue\": \"" + String(ay) + "\"},"
                      "\"az\": {\"integerValue\": \"" + String(az) + "\"},"
                      "\"alertLevel\": {\"integerValue\": \"" + String(alertLevel) + "\"},"
                      "\"message\": {\"stringValue\": \"" + message + "\"}"
                      "}}";

    int response = http.PATCH(jsonData);

    Serial.print("Firebase Response: ");
    Serial.println(response);

    http.end();
  }

  Serial.println("-------------------------------------");

  delay(500); // avoid spamming
}