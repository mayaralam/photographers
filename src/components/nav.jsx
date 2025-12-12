import { Link, useNavigate } from "react-router-dom";
export default function nav() {
  const navigate = useNavigate();
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm px-4">
        <div className="navbar-start md:pl-20 pl-0">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-black text-white dark:bg-white dark:text-black"
            >
              <li>
                <Link to="../contact">تواصل معنا</Link>
              </li>
              <li>
                <Link to="../about"> من نحن</Link>
              </li>
              <li>
                <Link to="../photographers">المصورين</Link>
              </li>
              <li>
                <Link to="/"> الرئيسية</Link>
              </li>
            </ul>
          </div>
          <a
            onClick={() => navigate("/register")}
            className="btn px-3 cursor-pointer text-white dark:text-black bg-black dark:bg-white rounded-lg"
          >
            تسجيل الدخول
          </a>
        </div>
        <div className="navbar-center">
          <ul className="menu menu-horizontal px-1 hidden lg:flex">
            <li>
              <Link to="../contact">تواصل معنا</Link>
            </li>
            <li>
              <Link to="../about"> من نحن</Link>
            </li>
            <li>
              <Link to="../photographers">المصورين</Link>
            </li>
            <li>
              <Link to="/"> الرئيسية</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end md:pr-20 pl-0 ">
          <div className=" flex items-center">
            <a className="btn btn-ghost text-lg">لِنس فوتو</a>

            <div className="shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 32 32"
              >
                <g fill="none">
                  <path
                    fill="#d3d3d3"
                    d="M5.5 11a.5.5 0 0 0-.5.5V13h4v-1.5a.5.5 0 0 0-.5-.5zm16 0a.5.5 0 0 0-.5.5V13h6v-1.5a.5.5 0 0 0-.5-.5z"
                  />
                  <path
                    fill="#e6e6e6"
                    d="M2 14a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v2.5L28 22l2 5.5v.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-.5L3.5 22L2 16.5z"
                  />
                  <path
                    fill="#533566"
                    d="M2 16.5a.5.5 0 0 1 .5-.5h27a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-27a.5.5 0 0 1-.5-.5z"
                  />
                  <path
                    fill="#321b41"
                    d="M22 22a6 6 0 1 1-12 0a6 6 0 0 1 12 0"
                  />
                  <path
                    fill="#9b9b9b"
                    d="M16 27a5 5 0 1 0 0-10a5 5 0 0 0 0 10m0 2a7 7 0 1 1 0-14a7 7 0 0 1 0 14"
                  />
                  <path
                    fill="#433b6b"
                    d="M18.5 22a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0"
                  />
                  <path
                    fill="#fff"
                    d="M19.083 19.875c.414.717.362 1.523-.116 1.799c-.479.276-1.202-.082-1.616-.799s-.363-1.523.116-1.8c.478-.275 1.201.082 1.616.8"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
