const InlineComponent = () => {
  const styles = {
    color: "red",
    fontSize: "100px",
  };
  return (
    <>
      <div style={styles}>InlineComponent</div>
      <div style={styles}>another Component</div>
    </>
  );
};

export default InlineComponent;
