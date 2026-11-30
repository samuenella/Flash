// LandmarkLayer.tsx
import React from "react";
import { Layer, GeoJSONSource } from "@maplibre/maplibre-react-native";
import landmarksGeoJSON from "@/constants/landmarksGeoJSON";

const landmarksById = landmarksGeoJSON.reduce((index, feature) => {
	if (feature.id === undefined) return index;
	const features = index.get(feature.id) ?? [];
	features.push(feature);
	index.set(feature.id, features);
	return index;
}, new Map<string | number, typeof landmarksGeoJSON>());

function LandmarkLayer({
	highlightLandmark,
	landmarkID,
}: {
	highlightLandmark: boolean;
	landmarkID: string;
}) {
	const selected = landmarksById.get(landmarkID);
	const selectedFeatureCollection = {
		type: "FeatureCollection" as const,
		features: selected ?? [],
	};

	return (
		<GeoJSONSource id="selected-building" data={selectedFeatureCollection}>
			<Layer
				type="fill-extrusion"
				id="highlight-building"
				afterId="building-3d"
				style={{
					fillExtrusionColor: "#dbad40", // highlight color
					fillExtrusionHeight: ["get", "render_height"],
					fillExtrusionBase: ["get", "render_min_height"],
					fillExtrusionOpacity: highlightLandmark ? 0.7 : 0,
				}}
			/>
		</GeoJSONSource>
	);
}

export default React.memo(LandmarkLayer);
