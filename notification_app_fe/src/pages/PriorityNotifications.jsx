import { useCallback, useEffect, useState } from "react";
import { getNotifications } from "../api/api";
import { getPriority } from "../utils/priority";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
  CircularProgress,
  Divider,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import EventIcon from "@mui/icons-material/Event";
import AssessmentIcon from "@mui/icons-material/Assessment";

const PriorityNotifications = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await getNotifications();
      const top = getPriority(res, 10);
      setData(top);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error(err);
      setError("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  }, []);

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
        <Typography variant="h4" align="center" gutterBottom color="text.primary">
          Top Priority Notifications
        </Typography>

        {lastUpdated && (
          <Typography
            variant="caption"
            display="block"
            align="center"
            mb={2}
            color="text.secondary"
          >
            Last updated: {lastUpdated}
          </Typography>
        )}

        {error && (
          <Typography color="error" align="center">
            {error}
          </Typography>
        )}

        {loading ? (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <CircularProgress />
          </div>
        ) : (
          data.map((n) => (
            <Card
              key={n.ID}
              sx={{
                mb: 2,
                borderRadius: 3,
                boxShadow: 2,
                transition: "0.3s",
                "&:hover": { transform: "translateY(-2px)" },
                borderLeft: (theme) => `6px solid ${theme.palette.error.main}`,
                backgroundColor: "background.paper",
              }}
            >
              <CardContent>
                <Chip label="HIGH PRIORITY" color="error" size="small" sx={{ mb: 1 }} />
                <Box display="flex" alignItems="center" gap={2}>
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
                    <Typography variant="h6" sx={{ lineHeight: 1.3 }} color="text.primary">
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
                      <Divider orientation="vertical" flexItem />
                      <Typography variant="caption" color="text.secondary">
                        {new Date(n.Timestamp).toLocaleString()}
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))
        )}

        {data.length === 0 && !loading && !error && (
          <Typography align="center" mt={5} color="text.secondary">
            No notifications available
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default PriorityNotifications;
