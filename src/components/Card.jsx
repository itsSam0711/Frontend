export default function Card({ index }) { 
    return (
        <div className="container row p-4">
            <div className="card mb-3 p-4 " style={{ maxWidth: '540px' }}>
                <div className="card-title">
                    <h5 className="card-title">Card title {index}</h5>
                </div>
                <div className="card-body">
                    <p className="card-text">
                      This is a wider card with supporting text below as a natural lead-in to additional content. 
                      This content is a little bit longer.
                    </p>
                    <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
                </div>
            </div>
        </div>
    );
}