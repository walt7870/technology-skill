import unittest

from rewrite import parse_rewrite
from routing import route_rewrite


class RewriteTests(unittest.TestCase):
    def setUp(self):
        self.fixture = {"history": [{"content": "SKU-LAMP-003"}], "question": "这款保修多久？"}

    def test_valid_existing_product(self):
        value = parse_rewrite('{"query":"SKU-LAMP-003保修多久","product_id":"SKU-LAMP-003","needs_clarification":false}', self.fixture)
        self.assertEqual(value["product_id"], "SKU-LAMP-003")

    def test_invented_product_is_rejected(self):
        with self.assertRaises(ValueError):
            parse_rewrite('{"query":"SKU-LAMP-999保修","product_id":"SKU-LAMP-999","needs_clarification":false}', self.fixture)

    def test_product_in_field_must_be_in_query(self):
        with self.assertRaises(ValueError):
            parse_rewrite('{"query":"保修多久","product_id":"SKU-LAMP-003","needs_clarification":false}', self.fixture)

    def test_partial_product_is_rejected(self):
        with self.assertRaises(ValueError):
            parse_rewrite('{"query":"LAMP 保修","product_id":"LAMP","needs_clarification":false}', self.fixture)

    def test_invalid_boolean_and_extra_fields(self):
        for raw in ['{"query":"保修多久","product_id":null,"needs_clarification":"false"}', '{"query":"保修多久","product_id":null,"needs_clarification":false,"answer":"永远"}']:
            with self.assertRaises(ValueError):
                parse_rewrite(raw, self.fixture)

    def test_empty_history_reference_is_blocked_despite_model_flag(self):
        fixture = {"history": [], "question": "它能退吗？"}
        result = route_rewrite(fixture, {"query": "它能退吗？", "needs_clarification": False})
        self.assertEqual(result["action"], "clarify")
        self.assertIsNone(result["query"])

    def test_explicit_general_question_is_not_an_ungrounded_reference(self):
        fixture = {"history": [], "question": "保温杯退货有哪些条件？"}
        self.assertEqual(route_rewrite(fixture, {"query": fixture["question"], "needs_clarification": False})["action"], "search")


if __name__ == "__main__":
    unittest.main()
