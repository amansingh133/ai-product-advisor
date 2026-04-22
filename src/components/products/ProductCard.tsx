import React from "react";
import { Card, Text, Chip } from "react-native-paper";
import { Product } from "../types";

type Props = { product: Product };

const ProductCard = ({ product }: Props) => {
  return (
    <Card style={{ marginVertical: 8 }}>
      <Card.Title
        title={`${product.brand} — ${product.product_name}`}
        subtitle={product.category}
      />
      <Card.Content>
        <Text variant="bodyMedium">{product.description}</Text>
        {product.reason ? (
          <Text
            variant="bodyMedium"
            style={{ marginTop: 8, fontStyle: "italic" }}
          >
            Why: {product.reason}
          </Text>
        ) : null}
        <Text style={{ marginTop: 8 }} variant="titleMedium">
          ₹{product.price}
        </Text>
        <Chip style={{ marginTop: 8 }} icon="star">
          Recommended
        </Chip>
      </Card.Content>
    </Card>
  );
};

export default React.memo(ProductCard);
