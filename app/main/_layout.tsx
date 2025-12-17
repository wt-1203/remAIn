import { DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { useTranslation } from 'react-i18next';
import { Colors } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';

function CustomDrawerContent(props: any) {
    const router = useRouter();
    const { t } = useTranslation();
    const { logout } = useAuthStore();

    return (
        <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 40 }}>
            <DrawerItemList {...props} />

            <DrawerItem
                label={t('drawer.mypage')}
                onPress={() => router.push('/account/mypage')}
                labelStyle={{ fontFamily: 'NotoSansJP_700Bold', color: Colors.light.text }}
            />
            <DrawerItem
                label={t('drawer.plan')}
                onPress={() => router.push('/account/plan')}
                labelStyle={{ fontFamily: 'NotoSansJP_400Regular', color: Colors.light.text }}
            />
            <DrawerItem
                label={t('drawer.settings')}
                onPress={() => router.push('/account/settings')}
                labelStyle={{ fontFamily: 'NotoSansJP_400Regular', color: Colors.light.text }}
            />
            <DrawerItem
                label={t('drawer.logout')}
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
    const { t } = useTranslation();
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
                    drawerLabel: t('drawer.home'),
                    title: t('appName'),
                }}
            />
        </Drawer>
    );
}
