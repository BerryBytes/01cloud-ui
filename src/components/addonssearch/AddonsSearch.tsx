import React from 'react';
import clsx from 'clsx';
import { Paper, Input } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import { createStyles, Theme, WithStyles } from "@material-ui/core";

/* istanbul ignore next */
const styles = (theme: Theme) =>
  createStyles({
    root: {
    borderRadius: '4px',
    alignItems: 'center',
    padding: theme.spacing(1),
    display: 'flex',
    flexBasis: 420
  },
  icon: {
    marginRight: theme.spacing(1),
    color: theme.palette.text.secondary
  },
  input: {
    flexGrow: 1,
    fontSize: '14px',
    lineHeight: '16px',
    letterSpacing: '-0.05px'
  }
});

interface Props extends WithStyles<typeof styles> {
  onChange: () => void
  style: any
  className: string
}

export const SearchInput = (props: Props) => {
  const { className, onChange, style, classes, ...rest } = props;


  return (
      <Paper
        { ...rest }
        className={ clsx(classes.root, className) }
        style={ style }
        data-test="main-container"
      >
          <SearchIcon className={ classes.icon } data-test="search-icon" />
          <Input
            { ...rest }
            className={ classes.input }
            disableUnderline
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange() }
            data-test="search-input"
          />
      </Paper>
  );
};

export default SearchInput;
