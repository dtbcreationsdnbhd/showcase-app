"use client";

import AddIcon from "@mui/icons-material/Add";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { createAccount } from "@/app/(office)/users/actions";
import NoticeSnackbar, { type AuthNotice } from "@/components/NoticeSnackbar";
import { cornerRadius } from "@/lib/ui";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: cornerRadius,
    bgcolor: "#fff",
  },
};

export default function CreateUserButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);
  const [notice, setNotice] = useState<AuthNotice | null>(null);

  return (
    <>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => {
          setSession((value) => value + 1);
          setOpen(true);
        }}
        sx={{ minWidth: 112, px: 3 }}
      >
        Create user
      </Button>
      <CreateUserDialog
        key={session}
        open={open}
        onClose={() => setOpen(false)}
        onCreated={(message) => {
          setOpen(false);
          setNotice({ id: String(Date.now()), message, tone: "success" });
          router.refresh();
        }}
        onError={(message) => {
          setNotice({ id: String(Date.now()), message, tone: "error" });
        }}
      />
      <NoticeSnackbar notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}

function CreateUserDialog({
  open,
  onClose,
  onCreated,
  onError,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: (message: string) => void;
  onError: (message: string) => void;
}) {
  const [role, setRole] = useState<"admin" | "user">("admin");
  const [pending, setPending] = useState(false);

  return (
    <Dialog
      open={open}
      onClose={() => {
        if (!pending) onClose();
      }}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: { borderRadius: cornerRadius },
        },
      }}
    >
      <Box
        component="form"
        action={async (formData) => {
          setPending(true);
          try {
            const result = await createAccount(formData);
            if (!result.ok) {
              onError(result.message);
              return;
            }
            onCreated(result.message);
          } finally {
            setPending(false);
          }
        }}
      >
        <Box sx={{ px: 3, pt: 3, pb: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, letterSpacing: "-0.01em" }}>
            Create user
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Admins sign in here with a username. Users sign in on the website with an email.
          </Typography>
        </Box>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            name="role"
            label="Role"
            select
            required
            fullWidth
            size="small"
            value={role}
            disabled={pending}
            onChange={(event) => setRole(event.target.value === "user" ? "user" : "admin")}
            helperText={
              role === "admin"
                ? "They can sign in to this admin site only."
                : "They can sign in to the website only."
            }
            sx={fieldSx}
          >
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="user">User</MenuItem>
          </TextField>
          {role === "admin" ? (
            <TextField
              name="username"
              label="Username"
              required
              disabled={pending}
              fullWidth
              size="small"
              autoComplete="off"
              helperText="Letters, numbers, dots, underscores, or hyphens."
              sx={fieldSx}
            />
          ) : (
            <TextField
              name="email"
              label="Email"
              type="email"
              required
              disabled={pending}
              fullWidth
              size="small"
              autoComplete="off"
              helperText="A real email address. Staff usernames stay on the admin site."
              sx={fieldSx}
            />
          )}
          <TextField
            name="password"
            label="Password"
            type="password"
            required
            disabled={pending}
            fullWidth
            size="small"
            autoComplete="new-password"
            helperText="At least 6 characters."
            sx={fieldSx}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button type="button" onClick={onClose} disabled={pending}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={pending} sx={{ minWidth: 96, height: 40 }}>
            {pending ? <CircularProgress size={18} color="inherit" /> : "Create"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
