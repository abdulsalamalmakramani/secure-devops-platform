import time
import random

print("AI Security Agent Started")

while True:

    events = [
        "Normal traffic",
        "Suspicious login detected",
        "Port scan detected",
        "Brute force attack suspected"
    ]

    print("AI Analysis:", random.choice(events))

    time.sleep(8)