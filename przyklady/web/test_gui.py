from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select, WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

with webdriver.Chrome() as driver:
    driver.get("http://127.0.0.1:8000/druk.html")
    arkusze = driver.find_element(By.ID, "sheets")
    arkusze.send_keys("10")
    papier = Select(driver.find_element(By.ID, "paper"))
    for kod, kwota in [("basic", 50), ("art", 70), ("basic", 50)]:
        papier.select_by_value(kod)
        cel = (By.ID, "feeDisplay")
        WebDriverWait(driver, 5).until(
            EC.text_to_be_present_in_element(cel, f"{kwota} zł")
        )
        wynik = driver.find_element(*cel).text.strip()
        assert wynik == f"{kwota} zł", (kod, wynik)
        print(kod, wynik)
