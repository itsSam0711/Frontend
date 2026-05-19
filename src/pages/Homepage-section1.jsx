export default function Section1() {


    return (
        <>
            <div className="container-fluid d-flex flex-column justify-content-center align-items-center w-full p-4"
                style={{ backgroundColor: "#f0f0f0", }}>
                <h2 className="m-5">The Threat of <strong style={{ color: "#a535f0", }}>AI-generated Deepfake</strong></h2>
                <div className="container row w-100 mt-4 g-3">

                    <div className="col-12 col-md-4 "
                    >
                        <div style={{borderRadius:"23px",}}
                        className="p-4 d-flex flex-column justify-content-center align-items-center bg-light">
                            <img src="newsletter.png" height={50} width={50} alt="icons" />
                            <h4 className="m-4 p-3">Content Propaganda</h4>
                            <p>The rise of political deepfakes makes it easier to manipulate public opinion through false narratives.</p>
                        </div>
                    </div>

                    <div className="col-12 col-md-4 "
                    >
                        <div style={{borderRadius:"23px",}}
                        className="p-4 d-flex flex-column justify-content-center align-items-center bg-light">
                            <img src="icon2.png" height={50} width={50} alt="icons" />
                            <h4 className="m-4 p-3">Fake Profiles</h4>
                            <p>Fake profiles on social platforms with AI-generated images & videos can lure people into deepfake scams.</p>
                        </div>
                    </div>

                    <div className="col-12 col-md-4 "
                    >
                        <div style={{borderRadius:"23px",}}
                        className="p-4 mb-5 d-flex flex-column justify-content-center align-items-center bg-light">
                            <img src="icon3.png" height={50} width={50} alt="icons" />
                            <h4 className="m-4 p-3">Real Time Video Manipulation</h4>
                            <p>Advanced scammers can hack live feeds and manipulate real-time videos.</p>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )

}