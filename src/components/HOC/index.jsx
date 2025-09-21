import ProductList from "../ProductList";

// eslint-disable-next-line no-unused-vars
function withLoading(Component) {
  const WrapperComponent = ({ isLoading, ...props }) => {
    if (isLoading) return <h1>Loading...</h1>;
    return (
      <>
        <Component isLoading={isLoading} {...props} />
      </>
    );
  };
  return WrapperComponent;
}

export default withLoading;
