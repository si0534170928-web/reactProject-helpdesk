import { Stack } from "@mui/material";
import OnCommentLoading from "./OnCommentLoading";
interface CommentListSkeletonProps {
  count?: number;
}

const OnCommentListLoading = ({ count = 3 }: CommentListSkeletonProps) => {
  return (
    <Stack spacing={2}>
      {Array.from({ length: count }).map((_, index) => (
        <OnCommentLoading key={`comment-skeleton-${index}`} />
      ))}
    </Stack>
  );
};
export default OnCommentListLoading;