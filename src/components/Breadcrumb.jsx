import { FaHome, FaChevronRight } from "react-icons/fa";

export default function Breadcrumb({ current, onGoHome }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onGoHome?.("#home");
        }}
      >
        <FaHome /> Home
      </a>
      <FaChevronRight className="bc-sep" aria-hidden="true" />
      <span aria-current="page">{current}</span>
    </nav>
  );
}
