import React from "react";
import PropTypes from "prop-types";

import {
  IconButton,
  Tooltip,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ActionButtons({
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <>
      {onView && (
        <Tooltip title="View">
          <IconButton
            onClick={onView}
            sx={{
              color: "#2196f3",
            }}
          >
            <VisibilityIcon />
          </IconButton>
        </Tooltip>
      )}

      {onEdit && (
        <Tooltip title="Edit">
          <IconButton
            onClick={onEdit}
            sx={{
              color: "#d4af37",
            }}
          >
            <EditIcon />
          </IconButton>
        </Tooltip>
      )}

      {onDelete && (
        <Tooltip title="Delete">
          <IconButton
            onClick={onDelete}
            sx={{
              color: "#f44336",
            }}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      )}
    </>
  );
}

ActionButtons.propTypes = {
  onView: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};