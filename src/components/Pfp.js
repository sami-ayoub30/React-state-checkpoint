import React, { Component } from "react";
import { Button, Card } from "react-bootstrap";

export default class Pfp extends Component {
  // State init
  constructor(props) {
    super(props);
    console.log("State init");

    this.state = {
      person: {
        fullName: "Ayoub Nasri",
        bio: "Hello 👋 iam a software developer student.",
        imgSrc:
          "https://images.pexels.com/photos/14653174/pexels-photo-14653174.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        profession: "Software developer",
      },
      count: 0,
    };
  }

  componentDidMount() {
    console.log("Component Mounted");

    setInterval(() => {
      this.setState({ count: this.state.count + 1 });
    }, 1000);
  }

  componentDidUpdate() {
    console.log("Component updated");
  }

  componentWillUnmount() {
    console.log("Component unmounted");
  }
  render() {
    console.log("Component rendred");
    let { fullName, bio, profession, imgSrc } = this.state.person;
    return (
      <>
        <h3 className="text-center">{this.state.count} sec</h3>
        <Card className="container" style={{ width: "18rem" }}>
          <Card.Img variant="top" src={imgSrc} />
          <Card.Body>
            <Card.Title>{fullName}</Card.Title>
            <Card.Text>{profession}</Card.Text>
            <Card.Text>{bio}</Card.Text>
            <Button
              href="https://www.linkedin.com/in/sami-ayoub-nasri-1680683a0/"
              variant="outline-primary"
            >
              LinkedIn
            </Button>
          </Card.Body>
        </Card>
      </>
    );
  }
}
