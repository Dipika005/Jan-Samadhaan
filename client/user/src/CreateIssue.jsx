import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    IconButton,
    Grid,
    Paper,
    Typography,
    Card,
    CardContent,
    Toolbar,
    BottomNavigation,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import Swal from "sweetalert2";

import { ID } from "appwrite";

import { ULB_OPTIONS, ISSUE_TYPES, DEPARTMENT_OPTIONS } from "./options.js";

const api = import.meta.env.VITE_API_URL;
const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID;

function CreateIssue({ user, setLoading, location, storage }) {
    const [images, setImages] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [department, setDepartment] = useState("");
    const [ulb, setUlb] = useState("");
    const [issueType, setIssueType] = useState("");

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        setImages((prev) => [...prev, ...files]);
    };

    const handleRemoveImage = (index) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const uploadImage = async (imageFile) => {
        const randomId = ID.unique();
        const renamedFile = new File([imageFile], randomId, {
            type: imageFile.type,
        });

        const promise = storage.createFile(bucketId, randomId, renamedFile);

        try {
            const response = await promise;

            console.log("Uploaded: ", response);

            const result = storage.getFileView({
                bucketId,
                fileId: response.$id,
            });

            return result;
        } catch (error) {
            console.log(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        let uploadedImageUrls = [];

        try {
            const uploadPromises = images.map((image) => uploadImage(image));

            uploadedImageUrls = await Promise.all(uploadPromises);

            console.log("All images uploaded: ", uploadedImageUrls);

            const response = await axios.post(`${api}/create-issue/`, {
                departmentID: department,
                ulbID: ulb,
                userID: user.id,
                photos: uploadedImageUrls,
                username: user.name,
                email: user.email,
                title: title,
                description: description,
                type: issueType,
                location,
            });

            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "success",
                title: "Issue submitted successfully!",
                showConfirmButton: false,
                timer: 5000,
                timerProgressBar: true,
            });

            console.log(response.data);
        } catch (error) {
            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "error",
                title: `Error submitting issue: ${
                    error.response?.data?.message || error.message
                }`,
                showConfirmButton: false,
                timer: 5000,
                timerProgressBar: true,
            });

            console.log(
                "Error submitting issue:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                p: { xs: 2, sm: 3 },
                background:
                    "linear-gradient(to bottom right, #fdfff1, #f2baff)",
                backgroundAttachment: "fixed",
                minHeight: "100vh",
            }}
        >
            <Toolbar />

            <Card
                sx={{
                    width: "100%",
                    maxWidth: 500,
                    borderRadius: 3,
                    background: "rgba(255, 255, 255, 0.3)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "2px 2px 16px 0px rgba(0, 0, 0, 0.1)",
                }}
            >
                <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        mb={2}
                        textAlign="center"
                    >
                        Create New Issue
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        display="flex"
                        flexDirection="column"
                        gap={2}
                    >
                        <TextField
                            label="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            fullWidth
                            required
                        />
                        <Box
                            variant="outlined"
                            sx={{
                                p: 2,
                                border: "2px dashed #ccc",
                                textAlign: "center",
                                borderRadius: 2,
                            }}
                        >
                            <Button
                                variant="contained"
                                component="label"
                                startIcon={<UploadFileIcon />}
                                sx={{ borderRadius: 2, px: 3 }}
                            >
                                Upload Images
                                <input
                                    type="file"
                                    hidden
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </Button>
                            <Typography
                                variant="body2"
                                mt={1}
                                color="text.secondary"
                            >
                                PNG, JPG up to 5MB
                            </Typography>
                        </Box>
                        {images.length > 0 && (
                            <Grid container spacing={1}>
                                {images.map((file, index) => (
                                    <Grid key={index}>
                                        <Paper
                                            elevation={3}
                                            sx={{
                                                position: "relative",
                                                borderRadius: 2,
                                                overflow: "hidden",
                                            }}
                                        >
                                            <img
                                                src={URL.createObjectURL(file)}
                                                alt="preview"
                                                style={{
                                                    width: "100%",
                                                    height: 100,
                                                    objectFit: "cover",
                                                }}
                                            />
                                            <IconButton
                                                size="small"
                                                sx={{
                                                    position: "absolute",
                                                    top: 4,
                                                    right: 4,
                                                    bgcolor:
                                                        "rgba(255,255,255,0.8)",
                                                }}
                                                onClick={() =>
                                                    handleRemoveImage(index)
                                                }
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                        )}
                        <TextField
                            label="Description"
                            multiline
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            fullWidth
                            required
                        />
                        <FormControl fullWidth required>
                            <InputLabel>ULB</InputLabel>
                            <Select
                                value={ulb}
                                label="ULB"
                                onChange={(e) => setUlb(e.target.value)}
                                sx={{ borderRadius: 2 }}
                            >
                                {Object.entries(ULB_OPTIONS).map(
                                    ([value, label]) => (
                                        <MenuItem key={value} value={value}>
                                            {label}
                                        </MenuItem>
                                    )
                                )}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth required>
                            <InputLabel>Department</InputLabel>
                            <Select
                                value={department}
                                label="Department"
                                onChange={(e) => setDepartment(e.target.value)}
                                sx={{ borderRadius: 2 }}
                            >
                                {Object.entries(DEPARTMENT_OPTIONS).map(
                                    ([value, label]) => (
                                        <MenuItem key={value} value={value}>
                                            {label}
                                        </MenuItem>
                                    )
                                )}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth required>
                            <InputLabel>Issue Type</InputLabel>
                            <Select
                                value={issueType}
                                label="Issue Type"
                                onChange={(e) => setIssueType(e.target.value)}
                                sx={{ borderRadius: 2 }}
                            >
                                {Object.entries(ISSUE_TYPES).map(
                                    ([value, label]) => (
                                        <MenuItem key={value} value={value}>
                                            {label}
                                        </MenuItem>
                                    )
                                )}
                            </Select>
                        </FormControl>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            sx={{
                                py: 1.5,
                                borderRadius: 2,
                                fontWeight: "bold",
                                fontSize: "1rem",
                            }}
                        >
                            Submit Issue
                        </Button>{" "}
                    </Box>
                </CardContent>
            </Card>

            <BottomNavigation />
        </Box>
    );
}

export default CreateIssue;
