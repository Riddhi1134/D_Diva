import { useEffect, useState } from "react";
import { useLocation, NavLink } from "react-router-dom";

import PropTypes from "prop-types";

import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Icon from "@mui/material/Icon";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

import SidenavCollapse from "examples/Sidenav/SidenavCollapse";
import SidenavRoot from "examples/Sidenav/SidenavRoot";

import {
  useMaterialUIController,
  setMiniSidenav,
  setTransparentSidenav,
  setWhiteSidenav,
} from "context";

function Sidenav({ brandName, routes, ...rest }) {
  const [controller, dispatch] = useMaterialUIController();

  const {
    miniSidenav,
    transparentSidenav,
    whiteSidenav,
    darkMode,
    sidenavColor,
  } = controller;

  const location = useLocation();
  const collapseName = location.pathname.replace("/", "");

  const [openProduct, setOpenProduct] = useState(true);

  let textColor = "white";

  if (transparentSidenav || (whiteSidenav && !darkMode)) {
    textColor = "dark";
  } else if (whiteSidenav && darkMode) {
    textColor = "inherit";
  }

  useEffect(() => {
    function handleResize() {
      setMiniSidenav(dispatch, window.innerWidth < 1200);

      setTransparentSidenav(
        dispatch,
        window.innerWidth < 1200 ? false : transparentSidenav
      );

      setWhiteSidenav(
        dispatch,
        window.innerWidth < 1200 ? false : whiteSidenav
      );
    }

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch, location]);

  let insideProduct = false;

  const renderRoutes = routes.map((item) => {
    const { type, title, name, icon, key, href, route } = item;

    let returnValue = null;

    // =========================
    // PRODUCT MAIN MENU
    // =========================

    if (type === "title" && key === "product-title") {
      insideProduct = true;

      returnValue = (
        <MDBox
          key={key}
          onClick={() => setOpenProduct((prev) => !prev)}
          sx={{ cursor: "pointer" }}
        >
          <SidenavCollapse
            name={title}
            icon={
              <Icon fontSize="small">
                inventory_2
              </Icon>
            }
            active={false}
          />
        </MDBox>
      );
    }

    // =========================
    // PRODUCT CHILD MENUS
    // =========================

    else if (
      insideProduct &&
      (key === "product-management" ||
        key === "brand-category-management")
    ) {
      if (!openProduct) return null;

      returnValue = (
        <NavLink key={key} to={route}>
          <SidenavCollapse
            name={name}
            icon={icon}
            active={key === collapseName}
          />
        </NavLink>
      );
    }

    // =========================
    // NORMAL SIDEBAR ITEMS
    // =========================

    else if (type === "collapse") {
      returnValue = href ? (
        <Link key={key} href={href} target="_blank" rel="noreferrer">
          <SidenavCollapse
            name={name}
            icon={icon}
            active={key === collapseName}
          />
        </Link>
      ) : (
        <NavLink key={key} to={route}>
          <SidenavCollapse
            name={name}
            icon={icon}
            active={key === collapseName}
          />
        </NavLink>
      );
    }

    return returnValue;
  });

  return (
    <SidenavRoot
      {...rest}
      variant="permanent"
      ownerState={{
        transparentSidenav,
        whiteSidenav,
        miniSidenav,
        darkMode,
      }}
    >
      {/* =========================
          BRAND
      ========================= */}

      <MDBox pt={3} pb={1} px={4} textAlign="center">
        <MDTypography variant="h6" color={textColor}>
          {brandName}
        </MDTypography>
      </MDBox>

      <Divider />

      {/* =========================
          SIDEBAR MENU
      ========================= */}

      <List>
        {renderRoutes}
      </List>

      {/* =========================
          BUTTON
      ========================= */}

     
    </SidenavRoot>
  );
}

Sidenav.propTypes = {
  brandName: PropTypes.string.isRequired,
  routes: PropTypes.array.isRequired,
};

export default Sidenav;