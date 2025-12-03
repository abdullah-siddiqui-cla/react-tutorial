import React, { Component } from "react";
import styles from "./FirstComponent.module.css"; // CSS Module
import "./global.css"; // Global CSS
import Button from "./Button";

class FirstComponent extends Component {
  // ---------------------------
  // STATE
  // ---------------------------
  state = {
    counter: 0,
    showMessage: true,
  };

  // ---------------------------
  // LIFECYCLE METHODS (Class Hooks)
  // ---------------------------

  // called once when component mounts
  componentDidMount() {
    console.log("Mounted!");
  }

  // called whenever state/props update
  componentDidUpdate(prevProps, prevState) {
    console.log("Updated!", { prevState });
  }

  // called before unmounting
  componentWillUnmount() {
    console.log("Unmounted!");
  }

  // ---------------------------
  // EVENT HANDLER
  // ---------------------------
  increaseCounter = () => {
    this.setState({ counter: this.state.counter + 1 });
  };

  toggleMessage = () => {
    this.setState({ showMessage: !this.state.showMessage });
  };

  // ---------------------------
  // RENDER METHOD
  // ---------------------------
  render() {
    const { counter, showMessage } = this.state;

    const a = 10;
    const b = [1, 2, 4];

    const c = true;

    let content = "";
    if (c) {
      content = "a";
    }

    // Inline styles
    const inlineBox = {
      border: "1px solid #ccc",
      padding: "10px",
      marginBottom: "10px",
      background: "#f9f9f9",
    };

    const abc = () => {
      return this.state.counter;
    };

    return (
      <div>
        <h1>{a}</h1>
        {b.map((e) => (
          <h1>{e}</h1>
        ))}
        {content}
        {abc()}
        <h2>React Class Component Example</h2>

        {/* Inline Styled Box */}
        <div style={inlineBox}>
          <p>Inline-styled box.</p>
        </div>

        {/* CSS Module Styled Button */}
        <button className={styles.moduleButton} onClick={this.increaseCounter}>
          Increase Counter
        </button>

        <p>
          Counter Value: <span className={styles.redText}>{counter}</span>
        </p>

        {/* Global CSS Styled Box */}
        <div className="globalBox">
          <p>This is a globally styled box.</p>
        </div>

        {/* Conditional Rendering */}
        <button onClick={this.toggleMessage}>Toggle Message</button>

        {showMessage ? (
          <p>The message is currently visible.</p>
        ) : (
          <p>The message is hidden.</p>
        )}

        <Button title="abc" />
      </div>
    );
  }
}

export default FirstComponent;
