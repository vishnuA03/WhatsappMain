import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ScrollView,
    Image,
    TextInput,
} from 'react-native';

import Header from '../components/Header';
import Footer from '../components/Footer/Footer';
import { homeStyles } from '../styles/home.styles';
import { CHAT_DATA, filters, ChatItem } from '../data/chatData';

const HomeScreen: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchText, setSearchText] = useState('');
    const [filteredData, setFilteredData] = useState<ChatItem[]>(CHAT_DATA);

    useEffect(() => {
        let data = [...CHAT_DATA];

        if (activeFilter === 'Unread') {
            data = data.filter(item => item.unreadCount && item.unreadCount > 0);
        } else if (activeFilter === 'Favourites') {
            data = data.filter(item => item.isFavourite);
        } else if (activeFilter === 'Groups') {
            data = data.filter(item => item.isGroup).slice(0, 3);
        }

        if (searchText.trim().length > 0) {
            data = data.filter(
                item =>
                    item.name.toLowerCase().includes(searchText.toLowerCase()) ||
                    item.lastMsg.toLowerCase().includes(searchText.toLowerCase())
            );
        }

        setFilteredData(data);
    }, [activeFilter, searchText]);

    const renderChatItem = ({ item }: { item: ChatItem }) => (
        <TouchableOpacity style={homeStyles.chatItem}>
            <Image source={item.avatar} style={homeStyles.avatar} />
            <View style={homeStyles.chatDetails}>
                <View style={homeStyles.chatHeader}>
                    <Text style={homeStyles.chatName} numberOfLines={1}>
                        {item.name}
                    </Text>
                    <Text
                        style={[
                            homeStyles.chatTime,
                            item.unreadCount ? homeStyles.activeTime : null,
                        ]}
                    >
                        {item.time}
                    </Text>
                </View>

                <View style={homeStyles.chatFooter}>
                    <Text style={homeStyles.lastMessage} numberOfLines={1}>
                        {item.lastMsg}
                    </Text>

                    {item.isFavourite && <Text style={homeStyles.starIcon}>★</Text>}

                    {!!item.unreadCount && (
                        <View style={homeStyles.unreadBadge}>
                            <Text style={homeStyles.unreadText}>
                                {item.unreadCount}
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={homeStyles.container}>
            <Header />

            {/* Search Bar */}
            <View style={homeStyles.searchWrapper}>
                <View style={homeStyles.searchContainer}>
                    <Image
                        source={require('../assets/header/s1.png')}
                        style={homeStyles.searchIcon}
                    />
                    <TextInput
                        style={homeStyles.searchTextInput}
                        placeholder="Ask Meta AI or Search"
                        placeholderTextColor="#8696a0"
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                </View>
            </View>

            {/* Filters */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={homeStyles.filterContainer}
            >
                {filters.map(filter => (
                    <TouchableOpacity
                        key={filter}
                        onPress={() => setActiveFilter(filter)}
                        style={[
                            homeStyles.chip,
                            activeFilter === filter && homeStyles.activeChip,
                        ]}
                    >
                        <Text
                            style={[
                                homeStyles.chipText,
                                activeFilter === filter && homeStyles.activeChipText,
                            ]}
                        >
                            {filter}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Chat List */}
            <FlatList
                data={filteredData}
                keyExtractor={item => item.id + activeFilter + searchText}
                renderItem={renderChatItem}
                extraData={filteredData}
                contentContainerStyle={{ paddingBottom: 250 }}
                showsVerticalScrollIndicator={false}
            />

            <Footer />
        </View>
    );
};

export default HomeScreen;
