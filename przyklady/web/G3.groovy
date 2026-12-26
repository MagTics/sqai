import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject

WebUI.openBrowser('')
try {
    WebUI.navigateToUrl('http://127.0.0.1:8000/druk.html')
    WebUI.setText(findTestObject('Druk/Arkusze'), '10')
    def papier = findTestObject('Druk/Papier')
    def kwota = findTestObject('Druk/Kwota')
    WebUI.verifyElementText(kwota, '50 zł')
    WebUI.selectOptionByValue(papier, 'art', false)
    WebUI.verifyElementText(kwota, '70 zł')
    WebUI.selectOptionByValue(papier, 'basic', false)
    WebUI.verifyElementText(kwota, '50 zł')
} finally {
    WebUI.closeBrowser()
}
