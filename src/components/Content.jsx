function Content(props) {
  return (
    <div className="content">

      <h1>🍴 Food Menu</h1>

      <button className="all" onClick={props.showAll}>
        All
      </button>

      <button className="fast" onClick={props.showFastFood}>
        Fast Food
      </button>

      <button className="rice" onClick={props.showRice}>
        Rice
      </button>

      <button className="dessert" onClick={props.showDessert}>
        Dessert
      </button>

    </div>
  );
}

export default Content;