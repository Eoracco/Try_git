function List(props) {

    cosnt category = props.category;
    const itemlists = props.items;

    //    fruits.sort((a, b) => a.name.localeCompare(b.name));  //alphabetical
    //  fruits.sort((a, b) => b.name.localeCompare(a.name));    // reverse alphabetical
    //fruits.sort((a, b) => a.calories - b.calories); // numeric from small to big
    //fruits.sort((a, b) => b.calories - c.calories);

    //const lowCalfruits = fruits.filter(fruit => fruit.calories < 100);
    //const highCalfruits = fruits.filter(fruit => fruit.calories > 100);



    const list_items = itemlists.map(item => <li key={item.id}>
        {item.name} : &nbsp;
        <b>{item.calories}</b></li>);
    return (<h3>{category}</h3><ol>{list_items}</ol>);
}

export default List