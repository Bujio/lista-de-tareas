import "./styles/styles.css";
import { makeH1 } from "./element";

const content = document.querySelector(".content");

const h1 = makeH1("HOla");
content.appendChild(h1);
