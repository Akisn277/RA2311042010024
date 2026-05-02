import { useCallback, useEffect, useState } from "react";
import { getNotifications } from "../api/api";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
  CircularProgress,
  Divider,
  Button,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import EventIcon from "@mui/icons-material/Event";
import AssessmentIcon from "@mui/icons-material/Assessment";

const AllNotifications = () => {
  const [data, setData] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [viewed, setViewed] = useState(new Set());

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = { page };
      if (type) params.notification_type = type;

      const res = await getNotifications(params);
      setData(res);
    } catch (err) {
      console.error(err);
      setError("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  }, [page, type]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchData();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchData]);

  const getIcon = (notificationType) => {
    if (notificationType === "Placement") return <WorkIcon color="success" />;
    if (notificationType === "Event") return <EventIcon color="primary" />;
    return <AssessmentIcon color="warning" />;
  };

  const isNew = (timestamp) => {
    const diff = (new Date() - new Date(timestamp)) / 1000;
    return diff < 3600;
  };

  const timeAgo = (timestamp) => {
    const diff = Math.floor((new Date() - new Date(timestamp)) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;

    return `${Math.floor(diff / 86400)}d ago`;
  };

  const grouped = data.reduce((acc, item) => {
    const key = item.Type || "Other";
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const typeOrder = ["Placement", "Event", "Result", "Other"];

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <CircularProgress />
        </div>
      );
    }

    if (error) {
      return (
        <Typography color="error" align="center">
          {error}
        </Typography>
      );
    }

    if (data.length === 0) {
      return (
        <Typography align="center" mt={5}>
          No notifications available
        </Typography>
      );
    }

    return typeOrder.map((group) => {
      const items = grouped[group] || [];
      if (!items.length) return null;

      return (
        <Box key={group} mb={2}>
          <Typography variant="subtitle2" sx={{ letterSpacing: 2, color: "gray", mt: 3 }}>
            {group === "Placement" ? "PLACEMENTS" : group.toUpperCase()}
          </Typography>
          <Divider sx={{ mb: 2 }} />
          {items.map((n) => (
            <Card
              key={n.ID}
              onClick={() => setViewed((prev) => new Set(prev).add(n.ID))}
              sx={{
                mb: 3,
                borderRadius: 3,
                boxShadow: 2,
                transition: "all 0.3s ease",
                "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
                opacity: viewed.has(n.ID) ? 0.6 : 1,
              }}
            >
              <CardContent>
                <Box
                  display="flex"
                  alignItems="center"
                  gap={2}
                  flexDirection={{ xs: "column", sm: "row" }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "action.hover",
                    }}
                  >
                    {getIcon(n.Type)}
                  </Box>

                  <Box flex={1}>
                    <Typography variant="h6" sx={{ lineHeight: 1.3, fontSize: { xs: "16px", sm: "20px" } }}>
                      {n.Message}
                    </Typography>

                    <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                      <Chip
                        label={n.Type}
                        size="small"
                        color={
                          n.Type === "Placement"
                            ? "success"
                            : n.Type === "Event"
                            ? "primary"
                            : "warning"
                        }
                      />
                      {isNew(n.Timestamp) && (
                        <Chip label="NEW" color="secondary" size="small" />
                      )}
                      <Divider orientation="vertical" flexItem />
                      <Typography variant="caption" color="text.secondary">
                        {timeAgo(n.Timestamp)}
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      );
    });
  };

  return (
    <Box
      sx={{
        backgroundColor: (theme) =>
          theme.palette.mode === "dark" ? theme.palette.background.default : "#f5f7fa",
        minHeight: "100vh",
        py: 3,
      }}
    >
      <Box sx={{ maxWidth: "650px", mx: "auto", textAlign: "left", px: 2 }}>
        <Typography variant="h4" align="center" fontWeight="bold" color="text.primary">
          Campus Notifications
        </Typography>
        <Typography align="center" color="text.secondary" mb={2}>
          Stay updated with placements, events and results
        </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" mb={3}>
        {["All", "Event", "Result", "Placement"].map((item) => (
          <Chip
            key={item}
            label={item}
            clickable
            color={type === (item === "All" ? "" : item) ? "primary" : "default"}
            onClick={() => {
              setType(item === "All" ? "" : item);
              setPage(1);
            }}
          />
        ))}
      </Stack>

      <Box display="flex" justifyContent="center" mt={2} sx={{ width: "100%" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          alignItems="center"
          justifyContent="center"
          sx={{ width: "100%" }}
        >
          <Button
            variant="contained"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            sx={{ minWidth: 140 }}
          >
            Prev
          </Button>

          <Typography variant="body2" align="center">
            Page {page}
          </Typography>

          <Button
            variant="contained"
            onClick={() => setPage((p) => p + 1)}
            sx={{ minWidth: 140 }}
          >
            Next
          </Button>

          <Button variant="outlined" onClick={fetchData} sx={{ minWidth: 140 }}>
            Refresh
          </Button>
        </Stack>
      </Box>

        {renderContent()}
      </Box>
    </Box>
  );
};

export default AllNotifications;
