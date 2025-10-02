import img1 from './assets/417208PD794A200.jpg';
import img2 from './assets/e432f4e4fdb1a4ce8383a523d1ffeba4.jpg';
import img3 from './assets/047e40d087095c079d204b35623234ef.jpg';


function Business() {
    const business = {
        background: "linear-gradient(105deg, #8e2c9bff, #ff8dddff, #e95069ff)",
        fontFamily: "sans-serif",
        color: "white",
    }
    const businessText = {
        textAlign: "center",
        marginTop: "70px",
        padding: "50px",
    }
    const h1 = {
        fontSize: "46px",
    }
    const p = {
        fontSize: "20px",
    }
    const img = {
        display: "flex",
        justifyContent: "center",
        marginBottom: "100px",
        padding: "80px",
        marginTop: "-50px",
    }

    return (
        <section style={business}>
            <div style={businessText}>
                <h1 style={h1}>Business And Marketing</h1>
                <p style={p}>ullam mauris nibh, pellentesque quis tincidunt eu, tincidunt sed nulla, sit amet <br />
                    tristique elit finibus.</p>
            </div>
            <div style={img} className='b-img'>
                <img src={img1} alt="1"  className='b-img-1' style={{
                    width: "400PX",
                    height: "400px",
                    marginLeft: "30px",
                }} />
                <img src={img2} alt="2" className='b-img-1' style={{
                    width: "400PX",
                    height: "400px",
                    marginLeft: "30px",
                }} />
                <img src={img3} alt="3" className='b-img-1' style={{
                    width: "400PX",
                    height: "400px",
                    marginLeft: "30px",
                }} />
            </div>

        </section>

    );
}

export default Business;