import React from "react";

const Team = () => {
  return (
    <div className="container mt-5">
      <div className="row text-center p-5">
        <h1 className="fs-3">People</h1>
      </div>
      <div
        className="row  mb-5 text-muted"
        style={{ lineHeight: "1.9", fontSize: "1.1em" }}
        >
        <div className="col-1"></div>
        <div className="col-5 p-5 text-center">
          <img
            src="/images/img-ansh-pj.jpg"
            alt=""
            style={{ borderRadius: "30%", width: "70%" }}
          />
          <h4 className="mt-4 mb-2">Ansh Singh</h4>
          <h6>Bachelor of Technology in Computer Science</h6>
        </div>
        <div className="col-5 p-5">  
           
          <p>
          I am an aspiring Full-Stack Developer specializing in building scalable, efficient web solutions using the MERN stack.
          </p>
          <p>
          I thrive on diving into complex architectural problems and turning them into clean, high-performing code. Backed by hands-on project experience, I am looking to bring my passion for software engineering into a collaborative, forward-thinking development team.
          </p>
          <p>When I'm not coding, you can usually find me practicing my smash on the badminton court or heading out to the mountains for photography.</p>
          <p>
            Connect on <a href="https://www.instagram.com/main_ansh/">Instagram</a> / <a href="https://www.linkedin.com/in/im-anshsingh/">Linkedin</a>
            
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;
