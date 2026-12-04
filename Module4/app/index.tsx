import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Link href={"/feed"}>Feed</Link>
      <Link href={"/explore"}>Explore</Link>
      <Link href={"/profile/user"}>Profile</Link>
      <Link href={{ pathname: "/post/[postid]", params: { postid: "12333333333333333333" } }}>Post Id</Link>
      <Link href={{ pathname: "/admin/[...segments]", params: { segments: ["user", "1", "edit"] } }}>Admin</Link>
  <Link href={"/login"}>Login</Link>
    </View>
  );
}
