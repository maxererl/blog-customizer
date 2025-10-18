type SpacingProps = {
	height: string | number;
};

export const Spacing = ({ height }: SpacingProps) => {
	return <div style={{ height: height }}></div>;
};
