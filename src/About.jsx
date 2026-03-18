import React from "react";
import "./About.css";

export default function About(){
    return(
    <div className="about">
        <div className="who">
            <h2 className="who1">Know Who I'M</h2>
            <p>Hi everyone! I’m Ahileshwaran from Madurai, Tamilnadu. I’m currently working as a Jr.Processor at Exela Technologies. I completed my UG B.com (CA) in MKU University.</p>
        </div>

        <div className="order">
            <ol>
             <li>Playing Games 🎮</li>
             <li>Writing Tech Blogs ✍️</li>
             <li>Traveling and Exploring New Places 🌍</li>
            </ol>
        </div>

        <div className="who-right">
           <img className="who-img" src="code.png" alt="developer" />
        </div>


        <div className="s">
        <span>My Skills</span>
        </div>

        <div className="skills">
             
            <div className="skill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg" />
                <span>HTML</span>
            </div>

            <div className="skill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" />
                <span>Bootstrap</span>
            </div>

            <div className="skill">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg" />
                <span>CSS</span>
            </div>

            <div className="skill">
               <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" />
               <span>React</span>
            </div>

            <div className="skill">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" />
              <span>JavaScript</span>
            </div>

            <div className="skill">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" />
              <span>Node.js</span>
            </div>

            <div className="skill">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" />
              <span>MongoDB</span>
            </div>

            <div className="skill">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg" />
              <span>Photoshop</span>
            </div>

            <div className="skill">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" />
              <span>Figma</span>
            </div>
  
        </div>


             <div className="tool">
                <span>Tools I use</span>
             </div>

     <div className="tools">
        
            <div className="use">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" />
              <span>VS Code</span>
            </div>

            <div className="use">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/chrome/chrome-original.svg" />
              <span>Google</span>
            </div>

            <div className="use">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/behance/behance-original.svg" />
              <span>Behance</span>
            </div>

        </div>


    </div>
    );
}