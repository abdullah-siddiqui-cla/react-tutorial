import { Component } from "react";

class Button extends Component {
  render() {
    const { title } = this.props;

    return (
      <button className="cursor-pointer flex p-2 text-black bg-gray-300 rounded">
        {title}
      </button>
    );
  }
}

export default Button;
