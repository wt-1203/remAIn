import { DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Colors } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';

function CustomDrawerContent(props: any) {
    const router = useRouter();
    const { logout } = useAuthStore();

    return (
        <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 40 }}>
            <DrawerItemList {...props} />

            <DrawerItem
                label="マイページ"
                onPress={() => router.push('/account/mypage')}
                labelStyle={{ fontFamily: 'NotoSansJP_700Bold', color: Colors.light.text }}
            />
            <DrawerItem
                label="プラン確認"
                onPress={() => router.push('/account/plan')}
                labelStyle={{ fontFamily: 'NotoSansJP_400Regular', color: Colors.light.text }}
            />
            <DrawerItem
                label="設定"
                onPress={() => router.push('/account/settings')}
                labelStyle={{ fontFamily: 'NotoSansJP_400Regular', color: Colors.light.text }}
            />
            <DrawerItem
                label="ログアウト"
                onPress={() => {
                    logout();
                    router.replace('/');
                }}
                labelStyle={{ fontFamily: 'NotoSansJP_400Regular', color: Colors.light.error }}
            />
        </DrawerContentScrollView>
    );
}

export default function MainLayout() {
    return (
        <Drawer
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: false,
                drawerActiveTintColor: Colors.light.primary,
                drawerLabelStyle: { fontFamily: 'NotoSansJP_700Bold' },
            }}
        >
            <Drawer.Screen
                name="chat"
                options={{
                    drawerLabel: 'ホーム',
                    title: 'remAIn',
                }}
            />
        </Drawer>
    );
}
