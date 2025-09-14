export const HomePage = () => {
  return (
      <div className="container">
        <div className="top">
          <div className="topmost-left">
            <h1>Discover the power of design</h1>
            <p>
              Any open interval is, in fact, homeomorphic to the real line. Let
              X = (, 1) and Y = R. From the previous example it is clear that
              the general open set (a, b) is homeomorphic to (-1,1)
            </p>
            <button>Explore</button>
          </div>
          <div className="topmost-right">
            <img src="./images/img1.png" />
            <img src="img.png" />
          </div>
        </div>

        <div className="middle">
          <div className="mid-left">
            <img src="img.png" />
          </div>
          <div className="mid-right">
            <div className="mid-right-line"></div>
            <div className="mid-right-text-info">
              <p>
                The derivative of a function that is logarithmic is 1/(whaterver
                variable we have)dx/dy To find the integral of x^2, use U-sub
                technique
              </p>
            </div>
          </div>
        </div>

        <div className="bottom">
          <img src="img.png" />
          <img src="img.png" />
          <img src="img.png" />
        </div>
      </div>
  )
}