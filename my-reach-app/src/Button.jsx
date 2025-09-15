

function Button() {
    const handle_click = (e) => e.target.textContent = "ouch";
    return (<button onDoubleClick={(e) => handle_click(e)}>Click me</button>);
}

export default Button