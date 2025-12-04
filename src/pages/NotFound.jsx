import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery"


const NotFound = () => {
    const isMd = useMediaQuery("650px", {
        defaultMatches: true,
    });

    return (
        <>
        <Box 
            position={'relative'}
            minHeight={'calc(100vh - 250px)'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
            height={'1'}
            >
                <Grid container>
                <Grid
                item 
                container
                alignItems={'center'}
                justifyContent={'center'}
                xs = {12}
                md = {6}
                >
                    <Box
                    paddingY = {2}
                    paddingX = {{ sx: 4, sm: 6, md: 8 }}
                    >
                        <Typography
                        variant="h1"
                        component={"h1"}
                        align={isMd ? 'left' : 'center'}
                        sx={{ fontWeight: 700 }}
                        >
                            404
                        </Typography>
                        <Typography
                        variant="h5"
                        component="p"
                        align={isMd ? 'left' : 'center'}
                        >
                            something is wrong is probably us
                            <br />
                            please contact us {' '}
                            <br />
                            <Button variant="contained" href={"mailto:email@email.it"}>
                            Tell us
                            </Button>
                        </Typography>
                    </Box>
                </Grid>
                <Grid
                item 
                container
                alignItems={'center'}
                justifyContent={'center'}
                xs = {12}
                md = {6}
                >
                    <Box height={1} width={1} maxWidth={500}>
                        <Box 
                            component={'img'}
                            src = {"https://media.istockphoto.com/id/1404059706/vector/website-page-not-found-error-404-oops-worried-robot-character-peeking-out-of-outer-space.jpg?s=612x612&w=0&k=20&c=DvPAUof9UsNuNqCJy2Z7ZLLk75qDA3bbLXOOW_50wAk="}
                            width={1}
                            height={1}
                            >
                        </Box>
                    </Box>
                </Grid>
                </Grid>
            </Box>
        </>
    );
};

export default NotFound;