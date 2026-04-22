import React, { useEffect, useMemo } from "react";
import { View, FlatList } from "react-native";
import {
  TextInput,
  Button,
  HelperText,
  ActivityIndicator,
  Text,
  Divider,
  IconButton,
} from "react-native-paper";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";
import {
  clearResults,
  requestRecommendations,
  setQuery,
} from "./productAdvisorSlice";
import ProductCard from "../../components/products/ProductCard";

export default function ProductAdvisorScreen() {
  const dispatch = useDispatch();
  const { query, recommendations, loading, error } = useSelector(
    (s: RootState) => s.productAdvisor
  );

  const canSubmit = useMemo(
    () => query.trim().length > 3 && !loading,
    [query, loading]
  );

  const onSubmit = () => dispatch(requestRecommendations());
  const onClear = () => dispatch(clearResults());

  useEffect(() => {
    console.log(recommendations);
  }, [recommendations]);

  return (
    <View style={{ padding: 16, gap: 12, flex: 1 }}>
      <Text variant="headlineSmall">AI Product Advisor</Text>
      <TextInput
        label="Describe your need (e.g., 'lightweight laptop with long battery life')"
        mode="outlined"
        value={query}
        onChangeText={(t) => dispatch(setQuery(t))}
        multiline
      />
      <HelperText type={query.trim().length <= 3 ? "error" : "info"} visible>
        {query.trim().length <= 3
          ? "Please enter at least 4 characters"
          : "Press Get Recommendations to see matches"}
      </HelperText>

      <View style={{ flexDirection: "row", gap: 12 }}>
        <Button mode="contained" onPress={onSubmit} disabled={!canSubmit}>
          {loading ? "Thinking…" : "Get Recommendations"}
        </Button>
        <Button
          mode="outlined"
          onPress={onClear}
          disabled={loading || recommendations.length === 0}
        >
          Clear
        </Button>
      </View>

      {loading && (
        <View style={{ marginTop: 12, gap: 8 }}>
          <ActivityIndicator />
          <Text style={{ textAlign: "center" }}>
            Finding the best products for you...
          </Text>
          {/* Optional: Add skeleton placeholders */}
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <View
                key={i}
                style={{
                  height: 100,
                  backgroundColor: "#f0f0f0",
                  marginVertical: 4,
                }}
              />
            ))}
        </View>
      )}

      {error ? (
        <HelperText type="error" visible style={{ marginTop: 12 }}>
          {error}
        </HelperText>
      ) : null}

      {recommendations.length > 0 && (
        <>
          <Divider style={{ marginVertical: 12 }} />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text variant="titleMedium">Top Recommendations</Text>
            <IconButton
              icon="refresh"
              onPress={onSubmit}
              disabled={loading}
              accessibilityLabel="Refresh recommendations"
            />
          </View>

          <FlatList
            data={recommendations}
            keyExtractor={(_, i) => `rec-${i}`}
            renderItem={({ item }) => <ProductCard product={item} />}
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 24 }}
            initialNumToRender={5} // Render only 5 items initially
            maxToRenderPerBatch={10} // Limit batch rendering
            windowSize={10} // Reduce off-screen rendering
          />
        </>
      )}
    </View>
  );
}
