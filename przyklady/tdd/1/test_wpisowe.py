import unittest
from wpisowe import wpisowe

class TestWpisowe(unittest.TestCase):
    def test_jedna_osoba(self):
        self.assertEqual(wpisowe(1, False), 30)
