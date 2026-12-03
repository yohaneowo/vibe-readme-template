import unittest

from vercmp import Version, bump, compare, parse


class ParseTest(unittest.TestCase):
    def test_parses_plain_and_prefixed(self):
        self.assertEqual(parse("1.2.3"), Version(1, 2, 3))
        self.assertEqual(parse("v10.0.7"), Version(10, 0, 7))

    def test_rejects_other_forms(self):
        for text in ["1.2", "1.2.3-rc.1", "01.2.3", "a.b.c", ""]:
            with self.subTest(text=text):
                with self.assertRaises(ValueError):
                    parse(text)


class CompareTest(unittest.TestCase):
    def test_orders_numerically(self):
        self.assertEqual(compare("1.10.0", "1.9.0"), 1)
        self.assertEqual(compare("1.2.3", "v1.2.3"), 0)
        self.assertEqual(compare("0.9.9", "1.0.0"), -1)


class BumpTest(unittest.TestCase):
    def test_resets_lower_parts(self):
        self.assertEqual(bump("1.2.3", "major"), "2.0.0")
        self.assertEqual(bump("1.2.3", "minor"), "1.3.0")
        self.assertEqual(bump("1.2.3", "patch"), "1.2.4")

    def test_rejects_unknown_part(self):
        with self.assertRaises(ValueError):
            bump("1.2.3", "build")


class FormatTest(unittest.TestCase):
    def test_str_round_trips(self):
        self.assertEqual(str(parse("v4.5.6")), "4.5.6")


if __name__ == "__main__":
    unittest.main()
