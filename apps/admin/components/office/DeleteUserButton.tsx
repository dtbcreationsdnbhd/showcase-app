"use client";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { deleteAccount } from "@/app/(office)/users/actions";
import NoticeSnackbar, { type AuthNotice } from "@/components/NoticeSnackbar";
import { cornerRadius, rowDangerActionSx } from "@/lib/ui";

export default function DeleteUserButton({ id, login }: { id: string; login: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<AuthNotice | null>(null);
  const [pending, startTransition] = useTransition();

  function close() {
    if (pending) return;
    setOpen(false);
    setError(null);
  }

  function confirmDelete() {
    setError(null);
    startTransition(async () => {
      const result = await deleteAccount(id);
      if (!result.ok) {
        setError(result.message);
        return;
      }

      setOpen(false);
      setNotice({
        id: crypto.randomUUID(),
        message: result.message,
        tone: "success",
      });
      router.refresh();
    });
  }

  return (
    <>
      <IconButton
        aria-label={`Delete ${login}`}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        sx={rowDangerActionSx}
      >
        <DeleteOutlinedIcon sx={{ fontSize: 18 }} />
      </IconButton>
      <Dialog
        open={open}
        onClose={close}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: { borderRadius: cornerRadius },
          },
        }}
      >
        <Box sx={{ px: 3, pt: 3, pb: 1 }}>
          <Typography variant="h6">
            Confirm delete
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Delete &quot;{login}&quot;? This cannot be undone.
          </Typography>
          {error ? (
            <Typography variant="body2" color="error" role="alert" sx={{ mt: 1.5 }}>
              {error}
            </Typography>
          ) : null}
        </Box>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button type="button" onClick={close} disabled={pending}>
            Cancel
          </Button>
          <Button type="button" variant="contained" color="error" onClick={confirmDelete} disabled={pending}>
            {pending ? <CircularProgress size={18} color="inherit" /> : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
      <NoticeSnackbar notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}
