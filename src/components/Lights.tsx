export function Lights() {
  return (
    <>
      <ambientLight intensity={2} />
      <directionalLight position={[2, 2, 2]} intensity={2} />
    </>
  );
}
