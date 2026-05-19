import "./Section-3d.css";

export default function Section3d() {
  return (
    <>
    <h1 className="text-white m-5 align-content">Deep Fakes are hard to <strong className="text-primary">Detect</strong></h1>
      <div className="banner">
      <div className="slider" style={{ "--quantity": 10 }}>
        
        <div className="item" style={{ "--position": 1 }}>
          <img src="img1.jpg" alt="Image 1" />
        </div>

        <div className="item" style={{ "--position": 2 }}>
          <img src="img2.jpg" alt="Image 2" />
        </div>

        <div className="item" style={{ "--position": 3 }}>
          <img src="img3.jpg" alt="Image 3" />
        </div>

        <div className="item" style={{ "--position": 4 }}>
          <img src="img4.jpg" alt="Image 4" />
        </div>

        <div className="item" style={{ "--position": 5 }}>
          <img src="img5.jpg" alt="Image 5" />
        </div>

        <div className="item" style={{ "--position": 6 }}>
          <img src="img6.jpg" alt="Image 6" />
        </div>

        <div className="item" style={{ "--position": 7 }}>
          <img src="img7.jpg" alt="Image 7" />
        </div>

        <div className="item" style={{ "--position": 8 }}>
          <img src="img8.jpg" alt="Image 8" />
        </div>

        <div className="item" style={{ "--position": 9 }}>
          <img src="img9.jpg" alt="Image 9" />
        </div>

        <div className="item" style={{ "--position": 10 }}>
          <img src="img10.jpg" alt="Image 10" />
        </div>
      </div>
    {/* <div className="content">
        <h1>
        3D Carousel
        </h1>
        <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi.
        </p>
        <div className="model">
        
        </div>
        </div> */}

    </div>
        </>
  );
}