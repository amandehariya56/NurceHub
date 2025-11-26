/**
 * Messages/Chat Page
 * Full-featured chat interface
 */
import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Typography, Avatar, TextField, IconButton, Badge, Paper, Stack, Divider, InputAdornment, CircularProgress,
} from '@mui/material';
import { Send as SendIcon, Search as SearchIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { selectUser } from '../modules/auth/store/auth.slice';
import {
  fetchConversationsRequest, fetchMessagesRequest, sendMessageRequest, markAsReadRequest,
  selectConversations, selectMessages, selectCurrentConversation, selectMessagesLoading, selectSending,
} from '../modules/messaging/store/message.slice';

const MessagesPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const conversations = useSelector(selectConversations);
  const messages = useSelector(selectMessages);
  const currentConversation = useSelector(selectCurrentConversation);
  const loading = useSelector(selectMessagesLoading);
  const sending = useSelector(selectSending);

  const [selectedId, setSelectedId] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => { dispatch(fetchConversationsRequest()); }, [dispatch]);
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSelectConversation = (conv) => {
    setSelectedId(conv.id);
    dispatch(fetchMessagesRequest({ conversationId: conv.id }));
    if (conv.unreadCount > 0) dispatch(markAsReadRequest(conv.id));
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedId) return;
    dispatch(sendMessageRequest({ conversationId: selectedId, content: newMessage.trim() }));
    setNewMessage('');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return date.toLocaleDateString([], { weekday: 'short' });
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const filteredConversations = conversations.filter(c => 
    c.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const activeConv = conversations.find(c => c.id === selectedId);

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)', bgcolor: '#f5f5f5' }}>
      {/* Sidebar */}
      <Paper sx={{ width: 350, borderRadius: 0, display: 'flex', flexDirection: 'column', borderRight: '1px solid #e0e0e0' }}>
        <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Messages</Typography>
          <TextField fullWidth size="small" placeholder="Search conversations..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#9e9e9e' }} /></InputAdornment> }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: '#f5f5f5' } }} />
        </Box>
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          {filteredConversations.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}><Typography color="text.secondary">No conversations yet</Typography></Box>
          ) : filteredConversations.map((conv) => (
            <Box key={conv.id} onClick={() => handleSelectConversation(conv)}
              sx={{ p: 2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2, bgcolor: selectedId === conv.id ? 'rgba(25, 118, 210, 0.08)' : 'transparent',
                borderLeft: selectedId === conv.id ? '3px solid #1976d2' : '3px solid transparent', '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' } }}>
              <Badge badgeContent={conv.unreadCount} color="primary" overlap="circular">
                <Avatar sx={{ bgcolor: '#1976d2', width: 48, height: 48 }}>{conv.participant.avatar}</Avatar>
              </Badge>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography sx={{ fontWeight: conv.unreadCount > 0 ? 700 : 500, fontSize: 15 }}>{conv.participant.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{formatTime(conv.lastMessageTime)}</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: conv.unreadCount > 0 ? 600 : 400 }}>
                  {conv.lastMessage}
                </Typography>
                <Typography variant="caption" color="text.secondary">{conv.participant.company}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Chat Area */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {!selectedId ? (
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <Typography variant="h5" color="text.secondary" sx={{ mb: 1 }}>Select a conversation</Typography>
            <Typography variant="body2" color="text.secondary">Choose a conversation from the left to start chatting</Typography>
          </Box>
        ) : (
          <>
            {/* Chat Header */}
            <Paper sx={{ p: 2, borderRadius: 0, display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #e0e0e0' }}>
              <IconButton onClick={() => setSelectedId(null)} sx={{ display: { xs: 'flex', md: 'none' } }}><ArrowBackIcon /></IconButton>
              <Avatar sx={{ bgcolor: '#1976d2' }}>{activeConv?.participant.avatar}</Avatar>
              <Box>
                <Typography sx={{ fontWeight: 600 }}>{activeConv?.participant.name}</Typography>
                <Typography variant="caption" color="text.secondary">{activeConv?.participant.role} at {activeConv?.participant.company}</Typography>
              </Box>
            </Paper>

            {/* Messages */}
            <Box sx={{ flex: 1, overflow: 'auto', p: 2, bgcolor: '#fafafa' }}>
              {loading ? <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box> : messages.map((msg) => (
                <Box key={msg.id} sx={{ display: 'flex', justifyContent: msg.senderId === 'me' ? 'flex-end' : 'flex-start', mb: 1.5 }}>
                  <Box sx={{ maxWidth: '70%', p: 1.5, px: 2, borderRadius: msg.senderId === 'me' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    bgcolor: msg.senderId === 'me' ? '#1976d2' : 'white', color: msg.senderId === 'me' ? 'white' : 'text.primary',
                    boxShadow: msg.senderId === 'me' ? 'none' : '0 1px 2px rgba(0,0,0,0.1)' }}>
                    <Typography variant="body2">{msg.content}</Typography>
                    <Typography variant="caption" sx={{ display: 'block', textAlign: 'right', mt: 0.5, opacity: 0.7 }}>
                      {formatTime(msg.timestamp)}
                    </Typography>
                  </Box>
                </Box>
              ))}
              <div ref={messagesEndRef} />
            </Box>

            {/* Message Input */}
            <Paper sx={{ p: 2, borderRadius: 0, borderTop: '1px solid #e0e0e0' }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <TextField fullWidth size="small" placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }} />
                <IconButton color="primary" onClick={handleSendMessage} disabled={!newMessage.trim() || sending}
                  sx={{ bgcolor: '#1976d2', color: 'white', '&:hover': { bgcolor: '#1565c0' }, '&:disabled': { bgcolor: '#e0e0e0' } }}>
                  {sending ? <CircularProgress size={24} color="inherit" /> : <SendIcon />}
                </IconButton>
              </Stack>
            </Paper>
          </>
        )}
      </Box>
    </Box>
  );
};

export default MessagesPage;

