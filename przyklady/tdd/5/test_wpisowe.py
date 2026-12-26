import unittest
from wpisowe import wpisowe

class TestWpisowe(unittest.TestCase):
    def test_jedna_osoba(self):
        self.assertEqual(wpisowe(1, False), 30)

    def test_zamowienia(self):
        for osoby, materialy, cena in [(2, False, 60), (1, True, 40),
                                        (3, True, 120)]:
            with self.subTest(osoby=osoby, materialy=materialy):
                self.assertEqual(wpisowe(osoby, materialy), cena)

    def test_spoza_dziedziny(self):
        for osoby in [0, -1, 1.5]:
            with self.subTest(osoby=osoby):
                with self.assertRaises(ValueError):
                    wpisowe(osoby, False)
