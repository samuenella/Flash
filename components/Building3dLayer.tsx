// Building3dLayer.tsx
import React from "react";
import { Layer } from "@maplibre/maplibre-react-native";

function Building3dLayer({
	highlightLandmark,
}: {
	highlightLandmark: boolean;
}) {
	return (
		<Layer
			type="fill-extrusion"
			id="building-3d"
			source="openmaptiles"
			source-layer="building"
			style={{
				fillExtrusionColor: "#e1e0e0",
				fillExtrusionHeight: ["get", "render_height"],
				fillExtrusionBase: ["get", "render_min_height"],
				fillExtrusionOpacity: highlightLandmark ? 0 : 0.7,
			}}
		/>
	);
}

export default React.memo(Building3dLayer);
