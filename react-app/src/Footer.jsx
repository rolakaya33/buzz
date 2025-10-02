import { icon } from "@fortawesome/fontawesome-svg-core";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";


function Footer() {
    const footer1 = {
        background: "#292c33",
        marginTop: "-100px",
        fontFamily: "sans-serif",
        color: "white",
    }
    const footerul = {
        display: "flex",
        justifyContent: "space-evenly",
        padding: "80px",
    }
    const ul = {

    }
    const h6 = {
        fontSize: "20px",
    }
    const p = {

    }
    const icon = {
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        padding: "20px",
    }
    const footer2 = {
        padding: "80px",
        background: "#333333",

        textAlign: "center",
    }
    const link1 = {
        color: "#259bca",


    }
    const span = {
        color: "white",


    }

    return (
        <>
            <div style={footer1}>
                <div style={footerul} className="ul">
                    <div style={ul}>
                        <h6 style={h6}>Headline</h6>
                        <p style={p}>Sample footer text</p>
                    </div>
                    <div style={ul}>
                        <h6 style={h6}>Headline</h6>
                        <p>Sample footer text</p>
                    </div>
                    <div style={ul}>
                        <h6 style={h6}>Headline</h6>
                        <p>Sample footer text</p>
                    </div>
                    <div style={ul}>
                        <h6 style={h6}>Headline</h6>
                        <p>Sample footer text</p>
                    </div>
                </div>
                <div style={icon}>
                    <FaFacebookF color="white" size={"30px"} />
                    <FaTwitter color="white" size={"30px"} />
                    <FaInstagram color="white" size={"30px"} />
                    <FaLinkedinIn color="white" size={"30px"} />


                </div>
            </div>

            <div style={footer2}>
                <a href="#" style={link1} className="link">Website Templates</a>
                <span style={span}> created with </span>
                <a href="#" style={link1}  className="link">Website Builder Software</a>
            </div>
        </>
    );
}

export default Footer;