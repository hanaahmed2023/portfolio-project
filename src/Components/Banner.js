import { useState, useEffect } from 'react';
import './style.css';
import headerImg from '../assets/img/header-img.svg';
import downArrow from '../assets/img/down-arrow.svg';
import myCV from '../assets/img/CV.pdf';

export const Banner = () => {
    const [loopNum, setLoopNum] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [text, setText] = useState('');
    const [delta, setDelta] = useState(300 - Math.random() * 100);
    const [index, setIndex] = useState(1);
    const toRotate = ["Web Developer", "Web Designer", "UI/UX Designer"];
    const period = 2000;

    useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => { clearInterval(ticker) };
  }, [text])

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(prevDelta => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setIndex(prevIndex => prevIndex - 1);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setIndex(1);
      setDelta(500);
    } else {
      setIndex(prevIndex => prevIndex + 1);
    }
  }
    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = myCV;
        link.download = "Hana_CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="banner">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-12 col-md-6">
                        <span className='tagline'>Welcome to my portfolio!</span>
                        <h1>Hi! I'm Hana Web Designer<span className="wrap">{text}</span></h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum has been the industry's standard dummy text ever since the
                            1500s, when an unknown printer took a galley of type and scrambled it to make a type
                            specimen book.</p>
                        <button onClick={handleDownload}>
                            Download CV <img src={downArrow} alt="arrow" width="25px" />
                        </button>
                    </div>
                    <div className="col-12 col-md-6">
                        <img src={headerImg} alt="astronaut" className="astronaut-img" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;