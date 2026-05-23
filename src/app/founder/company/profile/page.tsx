"use client";

import {
    Avatar,
    Badge,
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    Container,
    Flex,
    Grid,
    GridItem,
    Heading,
    HStack,
    IconButton,
    Image,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalHeader,
    ModalOverlay,
    Popover,
    PopoverBody,
    PopoverContent,
    PopoverTrigger,
    Portal,
    Progress,
    Select,
    SimpleGrid,
    Tab,
    TabList,
    TabPanel,
    TabPanels,
    Tabs,
    Text,
    Textarea,
    useColorModeValue,
    useDisclosure,
    VStack,
    Wrap,
    WrapItem
} from "@chakra-ui/react";
import {
    Activity,
    BarChart3,
    Bookmark,
    Calendar1,
    Camera,
    ChevronDown,
    Clock,
    Edit3,
    Eye,
    FileText,
    Hash,
    Heart,
    Lightbulb,
    MapPin,
    MessageSquare,
    Mic,
    MoreHorizontal,
    Repeat2,
    Rocket,
    Search,
    Settings,
    Share2,
    Sparkles,
    Star,
    Target,
    Trophy,
    UserPlus,
    Users,
    Verified,
    Video,
    Zap
} from "lucide-react";
import { useEffect, useState } from "react";

type Post = {
  id: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  isLiked?: boolean;
  isPinned?: boolean;
  category: 'achievement' | 'update';
  mood?: 'excited' | 'professional' | 'grateful' | 'innovative';
  tags?: string[];
  location?: string;
};

type Message = {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
};

type Activity = {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'share' | 'view';
  user: string;
  content: string;
  timestamp: string;
  isRead: boolean;
};

const mockMessages: Message[] = [
  { id: '1', sender: 'TechVentures Co.', avatar: 'TV', content: 'Hi! We\'re interested in exploring partnership opportunities with your company.', timestamp: new Date(Date.now() - 3600000).toISOString(), isRead: false, priority: 'high' },
  { id: '2', sender: 'Innovation Labs', avatar: 'IL', content: 'Great post about your latest achievement! Would love to connect.', timestamp: new Date(Date.now() - 7200000).toISOString(), isRead: false, priority: 'medium' },
  { id: '3', sender: 'StartupHub', avatar: 'SH', content: 'Congratulations on your recent milestone! Amazing work.', timestamp: new Date(Date.now() - 86400000).toISOString(), isRead: true, priority: 'low' },
];

const mockActivities: Activity[] = [
  { id: '1', type: 'like', user: 'Sarah Chen', content: 'liked your achievement post', timestamp: new Date(Date.now() - 1800000).toISOString(), isRead: false },
  { id: '2', type: 'comment', user: 'David Kumar', content: 'commented on your company update', timestamp: new Date(Date.now() - 3600000).toISOString(), isRead: false },
  { id: '3', type: 'view', user: '127 people', content: 'viewed your company profile', timestamp: new Date(Date.now() - 5400000).toISOString(), isRead: true },
  { id: '4', type: 'share', user: 'TechCorp Inc.', content: 'shared your latest achievement', timestamp: new Date(Date.now() - 7200000).toISOString(), isRead: true },
];

const mockPosts: Post[] = [
  {
    id: '1',
    content: '🏆 HUGE ACHIEVEMENT! We just won "Startup of the Year" at the Global Innovation Awards 2025! This incredible honor belongs to every team member who believed in our vision. Thank you to our amazing community of supporters! 🚀✨',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=500&fit=crop',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    likes: 412,
    comments: 67,
    shares: 45,
    views: 2847,
    isLiked: true,
    isPinned: true,
    category: 'achievement',
    mood: 'excited',
    tags: ['startup', 'award', 'team'],
    location: 'San Francisco, CA'
  },
  {
    id: '2',
    content: '📈 Product Update: We\'ve just launched our AI-powered analytics dashboard! This game-changing feature helps businesses make data-driven decisions faster than ever. Our beta users are already seeing 40% improvement in decision-making speed!',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    timestamp: new Date(Date.now() - 172800000).toISOString(),
    likes: 189,
    comments: 24,
    shares: 12,
    views: 1234,
    isLiked: false,
    category: 'update',
    mood: 'professional',
    tags: ['product', 'AI', 'analytics'],
    location: 'Remote'
  },
  {
    id: '3',
    content: '🌟 MILESTONE ACHIEVED! We\'ve officially reached 50,000 active users worldwide! From a small team with a big dream to serving thousands of businesses globally - this journey has been incredible. Here\'s to the next 50K! 🎉',
    timestamp: new Date(Date.now() - 259200000).toISOString(),
    likes: 567,
    comments: 89,
    shares: 34,
    views: 3421,
    isLiked: true,
    category: 'achievement',
    mood: 'grateful',
    tags: ['milestone', 'users', 'growth']
  }
];

const postMoods = [
  { label: 'Excited', value: 'excited', emoji: '🚀', color: 'red.500' },
  { label: 'Professional', value: 'professional', emoji: '💼', color: 'blue.500' },
  { label: 'Grateful', value: 'grateful', emoji: '🙏', color: 'green.500' },
  { label: 'Innovative', value: 'innovative', emoji: '💡', color: 'yellow.500' },
];

export default function CompanyProfilePage() {
  const [company, setCompany] = useState<any>(null);
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [newPost, setNewPost] = useState("");
  const [postCategory, setPostCategory] = useState<'achievement' | 'update'>('update');
  const [postMood, setPostMood] = useState<'excited' | 'professional' | 'grateful' | 'innovative'>('professional');
  const [postTags, setPostTags] = useState<string>("");
  const [postLocation, setPostLocation] = useState<string>("");
  const [activeTab, setActiveTab] = useState(0);
  const [messages] = useState<Message[]>(mockMessages);
  const [activities] = useState<Activity[]>(mockActivities);
  const [isComposerExpanded, setIsComposerExpanded] = useState(false);
  
  const { isOpen: isMessagesOpen, onOpen: onMessagesOpen, onClose: onMessagesClose } = useDisclosure();
  const { isOpen: isScheduleOpen, onOpen: onScheduleOpen, onClose: onScheduleClose } = useDisclosure();
  
  const surface = useColorModeValue("white", "gray.800");
  const borderCol = useColorModeValue("gray.200", "gray.700");
  const bgGradient = useColorModeValue(
    "linear(135deg, #667eea 0%, #764ba2 100%)", 
    "linear(135deg, #4299e1 0%, #553c9a 100%)"
  );

  const unreadMessages = messages.filter(m => !m.isRead).length;
  const unreadActivities = activities.filter(a => !a.isRead).length;
  const highPriorityMessages = messages.filter(m => !m.isRead && m.priority === 'high').length;

  const achievements = posts.filter(post => post.category === 'achievement');
  const updates = posts.filter(post => post.category === 'update');
  const totalEngagements = posts.reduce((sum, post) => sum + post.likes + post.comments + post.shares, 0);

  // Meaningful company metrics for header
  const followers = 12847;
  const following = 234;
  const foundedYear = company?.foundedYear || '2021';

  useEffect(() => {
    try {
      const raw = localStorage.getItem("companyProfile");
      if (raw) setCompany(JSON.parse(raw));
    } catch {}
  }, []);

  const addPost = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now().toString(),
      content: newPost,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      isLiked: false,
      category: postCategory,
      mood: postMood,
      tags: postTags ? postTags.split(',').map(t => t.trim()) : [],
      location: postLocation || undefined
    };
    setPosts([post, ...posts]);
    setNewPost("");
    setPostTags("");
    setPostLocation("");
    setIsComposerExpanded(false);
  };

  const toggleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const formatTimeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    return `${minutes}m`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const handleDashboardClick = () => {
    // Navigate to dashboard - you can implement routing here
    console.log('Navigating to dashboard...');
    // Example: router.push('/dashboard') or window.location.href = '/dashboard'
  };

  const PostCard = ({ post }: { post: Post }) => (
    <Card 
      bg={surface} 
      border="1px solid" 
      borderColor={borderCol} 
      w="full" 
      shadow="xl"
      borderRadius="3xl"
      position="relative"
      _hover={{ shadow: "2xl", transform: "translateY(-4px)" }}
      transition="all 0.4s ease-in-out"
      overflow="hidden"
    >
      {post.isPinned && (
        <Box position="absolute" top={6} right={6} zIndex={2}>
          <Badge colorScheme="yellow" variant="solid" p={3} borderRadius="full" shadow="lg">
            <Star size={14} />
          </Badge>
        </Box>
      )}
      
      <Box
        position="absolute" top={0} left={0} right={0} h="6px"
        bg={post.category === 'achievement' ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' : 'linear-gradient(90deg, #3b82f6, #60a5fa)'}
      />
      
      <CardBody p={10}>
        <VStack align="stretch" spacing={8}>
          <HStack justify="space-between">
            <HStack spacing={5}>
              <Avatar size="lg" name={company?.companyName} src={company?.logoUrl} />
              <VStack align="start" spacing={2}>
                <HStack spacing={3}>
                  <Text fontWeight="700" fontSize="lg">{company?.companyName}</Text>
                  <Verified size={20} color="#3b82f6" />
                  {post.mood && (
                    <Badge 
                      colorScheme={postMoods.find(m => m.value === post.mood)?.color.split('.')[0]} 
                      variant="subtle" 
                      px={3} py={1} 
                      borderRadius="full"
                      fontSize="sm"
                    >
                      {postMoods.find(m => m.value === post.mood)?.emoji} {postMoods.find(m => m.value === post.mood)?.label}
                    </Badge>
                  )}
                </HStack>
                <HStack spacing={4} flexWrap="wrap">
                  <Text fontSize="sm" color="gray.500" fontWeight="500">
                    {formatTimeAgo(post.timestamp)} ago
                  </Text>
                  {post.location && (
                    <HStack spacing={1}>
                      <MapPin size={14} />
                      <Text fontSize="sm" color="gray.500">{post.location}</Text>
                    </HStack>
                  )}
                  <Badge 
                    colorScheme={post.category === 'achievement' ? 'yellow' : 'blue'} 
                    variant="solid" px={3} py={1} borderRadius="full" fontSize="xs" fontWeight="700"
                  >
                    {post.category === 'achievement' ? '🏆' : '⚡'} {post.category.toUpperCase()}
                  </Badge>
                </HStack>
              </VStack>
            </HStack>
            <Popover>
              <PopoverTrigger>
                <IconButton
                  aria-label="Post options"
                  icon={<MoreHorizontal size={20} />}
                  variant="ghost" size="lg" borderRadius="full"
                  _hover={{ bg: "gray.100", transform: "rotate(90deg)" }}
                  transition="all 0.3s"
                />
              </PopoverTrigger>
              <Portal>
                <PopoverContent w="280px" borderRadius="2xl" shadow="2xl" border="none">
                  <PopoverBody p={4}>
                    <VStack spacing={3} align="stretch">
                      <Button variant="ghost" size="md" justifyContent="flex-start" leftIcon={<Star size={18} />} borderRadius="xl">
                        {post.isPinned ? 'Unpin' : 'Pin'} Post
                      </Button>
                      <Button variant="ghost" size="md" justifyContent="flex-start" leftIcon={<Edit3 size={18} />} borderRadius="xl">
                        Edit Post
                      </Button>
                      <Button variant="ghost" size="md" justifyContent="flex-start" leftIcon={<BarChart3 size={18} />} borderRadius="xl">
                        View Analytics
                      </Button>
                      <Button variant="ghost" size="md" justifyContent="flex-start" leftIcon={<Bookmark size={18} />} borderRadius="xl">
                        Save as Template
                      </Button>
                    </VStack>
                  </PopoverBody>
                </PopoverContent>
              </Portal>
            </Popover>
          </HStack>
          
          <Text lineHeight="tall" fontSize="lg" color="gray.800" fontWeight="500">
            {post.content}
          </Text>
          
          {post.tags && post.tags.length > 0 && (
            <Wrap spacing={2}>
              {post.tags.map((tag, index) => (
                <WrapItem key={index}>
                  <Badge colorScheme="blue" variant="subtle" px={3} py={1} borderRadius="full" fontSize="sm">
                    #{tag}
                  </Badge>
                </WrapItem>
              ))}
            </Wrap>
          )}
          
          {post.imageUrl && (
            <Box borderRadius="2xl" overflow="hidden" shadow="lg">
              <Image 
                src={post.imageUrl} alt="Post image" w="full" h="400px" objectFit="cover"
                _hover={{ transform: "scale(1.02)" }} transition="transform 0.3s"
              />
            </Box>
          )}
          
          <HStack justify="space-between" pt={6} borderTop="2px solid" borderColor={borderCol}>
            <HStack spacing={10}>
              <Button 
                leftIcon={<Heart size={20} fill={post.isLiked ? "#ef4444" : "none"} />} 
                variant="ghost" size="lg" color={post.isLiked ? "red.500" : "gray.600"}
                _hover={{ color: "red.500", bg: "red.50", transform: "scale(1.1)" }}
                onClick={() => toggleLike(post.id)} transition="all 0.2s" borderRadius="2xl" px={6} fontWeight="600"
              >
                {formatNumber(post.likes)}
              </Button>
              <Button 
                leftIcon={<MessageSquare size={20} />} variant="ghost" size="lg" color="gray.600"
                _hover={{ color: "blue.500", bg: "blue.50", transform: "scale(1.1)" }}
                transition="all 0.2s" borderRadius="2xl" px={6} fontWeight="600"
              >
                {formatNumber(post.comments)}
              </Button>
              <Button 
                leftIcon={<Repeat2 size={20} />} variant="ghost" size="lg" color="gray.600"
                _hover={{ color: "green.500", bg: "green.50", transform: "scale(1.1)" }}
                transition="all 0.2s" borderRadius="2xl" px={6} fontWeight="600"
              >
                {formatNumber(post.shares)}
              </Button>
              <Button 
                leftIcon={<Eye size={20} />} variant="ghost" size="lg" color="gray.600"
                _hover={{ color: "purple.500", bg: "purple.50" }}
                transition="all 0.2s" borderRadius="2xl" px={6} fontWeight="600"
              >
                {formatNumber(post.views)}
              </Button>
            </HStack>
            <Text fontSize="sm" color="gray.500" fontWeight="600">
              {formatNumber(post.likes + post.comments + post.shares)} engagements
            </Text>
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );

  if (!company) return (
    <Flex justify="center" align="center" minH="100vh" bg={useColorModeValue("gray.50", "gray.900")}>
      <VStack spacing={8}>
        <Box className="relative">
          <Box className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500" />
          <Box className="absolute inset-0 rounded-full border-4 border-gray-200" />
        </Box>
        <VStack spacing={3}>
          <Text fontWeight="700" fontSize="2xl" bgGradient="linear(to-r, blue.600, purple.600)" bgClip="text">
            Loading your company profile...
          </Text>
          <Text color="gray.500" fontSize="lg">Preparing the ultimate experience</Text>
        </VStack>
      </VStack>
    </Flex>
  );

  return (
    <Box bg={useColorModeValue("gray.50", "gray.900")} minH="100vh">
      {/* REVOLUTIONARY Header */}
      <Box position="relative">
        <Box h="360px" bgGradient={bgGradient} position="relative" overflow="hidden">
          <Box 
            position="absolute" inset={0} opacity={0.2}
            backgroundImage="radial-gradient(circle at 30px 30px, white 3px, transparent 0), radial-gradient(circle at 90px 90px, white 2px, transparent 0)"
            backgroundSize="60px 60px" className="animate-pulse"
          />
          <Flex justify="space-between" align="center" p={10} position="relative" zIndex={3}>
            <HStack spacing={8}>
              <Heading size="2xl" color="white" fontWeight="900" letterSpacing="tight">
                {company.companyName}
              </Heading>
              {/* Back Button to Dashboard, replaces house icon and removes verified icon */}
              <Button
                leftIcon={<ChevronDown style={{ transform: 'rotate(90deg)' }} size={24} />}
                onClick={() => window.location.href = '/founder/dashboard'}
                size="lg"
                colorScheme="whiteAlpha"
                variant="solid"
                bg="whiteAlpha.200"
                color="white"
                borderRadius="2xl"
                px={6}
                py={3}
                fontSize="md"
                fontWeight="700"
                shadow="lg"
                border="2px solid"
                borderColor="whiteAlpha.300"
                _hover={{ 
                  bg: "whiteAlpha.300", 
                  transform: "translateY(-2px) scale(1.05)", 
                  shadow: "2xl",
                  borderColor: "whiteAlpha.500"
                }}
                _active={{
                  transform: "translateY(0px) scale(0.98)"
                }}
                transition="all 0.3s ease-in-out"
              >
                Dashboard
              </Button>
            </HStack>
            
            <HStack spacing={6}>
              {/* Activity Center */}
              <Popover placement="bottom-end">
                <PopoverTrigger>
                  <Box position="relative">
                    <IconButton
                      aria-label="Activity Center"
                      icon={<Activity size={28} />} variant="ghost" color="white" size="xl"
                      _hover={{ bg: "whiteAlpha.200", transform: "scale(1.1)", rotate: "10deg" }}
                      borderRadius="full" transition="all 0.3s"
                    />
                    {unreadActivities > 0 && (
                      <Badge
                        position="absolute" top="-2" right="-2" colorScheme="red" borderRadius="full"
                        fontSize="sm" minW="28px" h="28px" display="flex" alignItems="center" justifyContent="center"
                        border="4px solid white" fontWeight="900" className="animate-bounce"
                      >
                        {unreadActivities > 9 ? '9+' : unreadActivities}
                      </Badge>
                    )}
                  </Box>
                </PopoverTrigger>
                <Portal>
                  <PopoverContent w="500px" border="none" shadow="2xl" borderRadius="3xl">
                    <PopoverBody p={0}>
                      <VStack align="stretch" spacing={0}>
                        <Box p={8} borderBottom="1px solid" borderColor={borderCol}>
                          <HStack justify="space-between">
                            <Heading size="lg" fontWeight="700">Activity Center</Heading>
                            <Badge colorScheme="blue" variant="solid" px={4} py={2} borderRadius="full">
                              {unreadActivities} new
                            </Badge>
                          </HStack>
                        </Box>
                        <Box maxH="600px" overflowY="auto">
                          {activities.map((activity) => (
                            <Box key={activity.id} p={6} borderBottom="1px solid" borderColor={borderCol}
                              bg={activity.isRead ? "transparent" : "blue.50"}
                              _hover={{ bg: "gray.50", transform: "translateX(6px)" }}
                              cursor="pointer" transition="all 0.3s"
                            >
                              <HStack spacing={5} align="start">
                                <Box w="12px" h="12px" 
                                  bg={activity.type === 'like' ? 'red.400' : 
                                      activity.type === 'comment' ? 'blue.400' : 
                                      activity.type === 'share' ? 'green.400' : 
                                      activity.type === 'view' ? 'purple.400' : 'orange.400'}
                                  borderRadius="full" mt={2} className="animate-pulse"
                                />
                                <VStack align="start" spacing={3} flex={1}>
                                  <Text fontSize="md" fontWeight="600">
                                    <Text as="span" fontWeight="800" color="blue.600">{activity.user}</Text>
                                    {' '}{activity.content}
                                  </Text>
                                  <Text fontSize="sm" color="gray.500" fontWeight="600">
                                    {formatTimeAgo(activity.timestamp)} ago
                                  </Text>
                                </VStack>
                              </HStack>
                            </Box>
                          ))}
                        </Box>
                      </VStack>
                    </PopoverBody>
                  </PopoverContent>
                </Portal>
              </Popover>

              {/* Messages with Priority */}
              <Box position="relative">
                <IconButton
                  aria-label="Messages" icon={<MessageSquare size={28} />} variant="ghost" color="white" size="xl"
                  _hover={{ bg: "whiteAlpha.200", transform: "scale(1.1)" }} borderRadius="full" transition="all 0.3s"
                  onClick={onMessagesOpen}
                />
                {unreadMessages > 0 && (
                  <Badge
                    position="absolute" top="-2" right="-2"
                    colorScheme={highPriorityMessages > 0 ? "red" : "green"}
                    borderRadius="full" fontSize="sm" minW="28px" h="28px"
                    display="flex" alignItems="center" justifyContent="center"
                    border="4px solid white" fontWeight="900" className="animate-bounce"
                  >
                    {unreadMessages > 9 ? '9+' : unreadMessages}
                  </Badge>
                )}
              </Box>

              <IconButton
                aria-label="Settings" icon={<Settings size={28} />} variant="ghost" color="white" size="xl"
                _hover={{ bg: "whiteAlpha.200", transform: "rotate(180deg)" }} borderRadius="full" transition="all 0.5s"
              />
            </HStack>
          </Flex>
        </Box>

        <Container maxW="8xl" px={10}>
          <Grid templateColumns={{ base: "1fr", lg: "1fr 380px" }} gap={12} mt="-180px" position="relative">
            <GridItem>
              {/* 🌟 PERFECT Company Header with Meaningful Metrics */}
              <Card bg={surface} border="none" shadow="2xl" mb={12} borderRadius="3xl" overflow="hidden">
                <Box bgGradient="linear(to-r, blue.50, purple.50)" p={3}>
                  <CardBody p={12}>
                    <HStack spacing={12} align="start">
                      <Box position="relative">
                        <Avatar 
                          size="2xl" name={company.companyName} src={company.logoUrl}
                          border="10px solid white" shadow="2xl" w="150px" h="150px"
                          className="hover:scale-110 transition-transform duration-500"
                        />
                        <Box position="absolute" bottom="-6" right="-6" w="16" h="16" bg="green.400"
                          borderRadius="full" border="6px solid white" display="flex" alignItems="center" justifyContent="center"
                          className="animate-pulse"
                        >
                          <Verified size={20} color="white" />
                        </Box>
                      </Box>
                      
                      <VStack align="start" spacing={8} flex={1}>
                        <VStack align="start" spacing={4}>
                          <HStack spacing={6}>
                            <Heading size="3xl" fontWeight="900" color="gray.900" letterSpacing="tight">
                              {company.companyName}
                            </Heading>
                            <VStack spacing={2}>
                              <Verified size={36} color="#3b82f6" />
                              <Badge colorScheme="blue" variant="solid" fontSize="sm" px={3} py={1} borderRadius="full">
                                VERIFIED
                              </Badge>
                            </VStack>
                          </HStack>
                          <Text fontSize="2xl" color="gray.700" lineHeight="tall" fontWeight="600">
                            {company.shortPitch}
                          </Text>
                        </VStack>
                        
                        {/* 🎯 MEANINGFUL METRICS - Perfect for Company Profile Header */}
                        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={10} w="full">
                          <VStack spacing={3}>
                            <HStack>
                              <Users size={24} color="#3b82f6" />
                              <Text fontWeight="900" fontSize="2xl" color="blue.600">{formatNumber(followers)}</Text>
                            </HStack>
                            <VStack spacing={1}>
                              <Text color="gray.600" fontWeight="700" textAlign="center" fontSize="sm">Followers</Text>
                              <Badge colorScheme="green" variant="subtle" fontSize="xs">+18%</Badge>
                            </VStack>
                          </VStack>
                          <VStack spacing={3}>
                            <HStack>
                              <UserPlus size={24} color="#10b981" />
                              <Text fontWeight="900" fontSize="2xl" color="green.600">{formatNumber(following)}</Text>
                            </HStack>
                            <VStack spacing={1}>
                              <Text color="gray.600" fontWeight="700" textAlign="center" fontSize="sm">Following</Text>
                              <Badge colorScheme="blue" variant="subtle" fontSize="xs">+5%</Badge>
                            </VStack>
                          </VStack>
                          <VStack spacing={3}>
                            <HStack>
                              <Calendar1 size={24} color="#f59e0b" />
                              <Text fontWeight="900" fontSize="2xl" color="yellow.600">{foundedYear}</Text>
                            </HStack>
                            <VStack spacing={1}>
                              <Text color="gray.600" fontWeight="700" textAlign="center" fontSize="sm">Founded</Text>
                              <Badge colorScheme="yellow" variant="subtle" fontSize="xs">
                                {new Date().getFullYear() - parseInt(foundedYear)} years
                              </Badge>
                            </VStack>
                          </VStack>
                        </SimpleGrid>
                      </VStack>
                      
                      {/* 📏 Smaller Edit/Share Buttons */}
                      <VStack spacing={4}>
                        <Button 
                          leftIcon={<Edit3 size={18} />} colorScheme="blue" size="lg" borderRadius="2xl"
                          px={6} py={4} fontSize="md" fontWeight="700" shadow="xl"
                          _hover={{ transform: "translateY(-4px)", shadow: "2xl" }} transition="all 0.3s"
                        >
                          Edit Profile
                        </Button>
                        <Button 
                          leftIcon={<Share2 size={18} />} variant="outline" size="lg" borderRadius="2xl"
                          px={6} py={4} fontSize="md" fontWeight="700"
                          _hover={{ transform: "translateY(-4px)", shadow: "lg" }} transition="all 0.3s"
                        >
                          Share Profile
                        </Button>
                      </VStack>
                    </HStack>
                  </CardBody>
                </Box>
              </Card>

              {/* 🚀 ULTIMATE POST COMPOSER */}
              <Card bg={surface} border="1px solid" borderColor={borderCol} shadow="2xl" borderRadius="3xl" mb={10}>
                <CardBody p={isComposerExpanded ? 10 : 8}>
                  <VStack align="stretch" spacing={isComposerExpanded ? 8 : 6}>
                    <HStack spacing={6}>
                      <Avatar size="xl" name={company.companyName} src={company.logoUrl} />
                      <VStack align="start" spacing={2} flex={1}>
                        <Text fontWeight="700" color="gray.600" fontSize={isComposerExpanded ? "2xl" : "xl"}>
                          What's happening at {company.companyName}?
                        </Text>
                        {!isComposerExpanded && (
                          <Text color="gray.500" fontSize="md">Click to share an achievement, update, or milestone...</Text>
                        )}
                      </VStack>
                      {isComposerExpanded && (
                        <Button onClick={() => setIsComposerExpanded(false)} variant="ghost" size="sm">
                          <ChevronDown size={20} />
                        </Button>
                      )}
                    </HStack>
                    
                    <Textarea 
                      placeholder={isComposerExpanded ? 
                        "Share your company's latest achievement, product update, milestone, or exciting news with your network..." : 
                        "Share something amazing..."
                      }
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      onFocus={() => setIsComposerExpanded(true)}
                      rows={isComposerExpanded ? 6 : 3}
                      border="3px solid"
                      borderColor="gray.100"
                      _focus={{ borderColor: "blue.300", boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.1)" }}
                      fontSize="lg"
                      borderRadius="2xl"
                      fontWeight="500"
                    />
                    
                    {isComposerExpanded && (
                      <>
                        <HStack spacing={6} wrap="wrap">
                          <VStack align="start" spacing={2} flex={1} minW="200px">
                            <Text fontWeight="600" fontSize="sm" color="gray.700">Category</Text>
                            <HStack spacing={4}>
                              <Button
                                size="md"
                                variant={postCategory === 'achievement' ? 'solid' : 'outline'}
                                colorScheme="yellow"
                                leftIcon={<Trophy size={18} />}
                                onClick={() => setPostCategory('achievement')}
                                borderRadius="xl"
                              >
                                Achievement
                              </Button>
                              <Button
                                size="md"
                                variant={postCategory === 'update' ? 'solid' : 'outline'}
                                colorScheme="blue"
                                leftIcon={<Zap size={18} />}
                                onClick={() => setPostCategory('update')}
                                borderRadius="xl"
                              >
                                Update
                              </Button>
                            </HStack>
                          </VStack>
                          
                          <VStack align="start" spacing={2} flex={1} minW="200px">
                            <Text fontWeight="600" fontSize="sm" color="gray.700">Mood</Text>
                            <Select value={postMood} onChange={(e) => setPostMood(e.target.value as any)} borderRadius="xl">
                              {postMoods.map((mood) => (
                                <option key={mood.value} value={mood.value}>
                                  {mood.emoji} {mood.label}
                                </option>
                              ))}
                            </Select>
                          </VStack>
                        </HStack>
                        
                        <HStack spacing={6}>
                          <InputGroup flex={1}>
                            <InputLeftElement>
                              <Hash size={18} color="gray.400" />
                            </InputLeftElement>
                            <Input 
                              placeholder="Add tags (comma separated)"
                              value={postTags}
                              onChange={(e) => setPostTags(e.target.value)}
                              borderRadius="xl"
                            />
                          </InputGroup>
                          <InputGroup flex={1}>
                            <InputLeftElement>
                              <MapPin size={18} color="gray.400" />
                            </InputLeftElement>
                            <Input 
                              placeholder="Add location"
                              value={postLocation}
                              onChange={(e) => setPostLocation(e.target.value)}
                              borderRadius="xl"
                            />
                          </InputGroup>
                        </HStack>
                      </>
                    )}
                    
                    <HStack justify="space-between">
                      <HStack spacing={8}>
                        <Button leftIcon={<Camera size={24} />} variant="ghost" colorScheme="blue" size="lg" borderRadius="xl" px={6}>
                          Photo
                        </Button>
                        <Button leftIcon={<Video size={24} />} variant="ghost" colorScheme="purple" size="lg" borderRadius="xl" px={6}>
                          Video
                        </Button>
                        <Button leftIcon={<FileText size={24} />} variant="ghost" colorScheme="green" size="lg" borderRadius="xl" px={6}>
                          Document
                        </Button>
                        <Button leftIcon={<Mic size={24} />} variant="ghost" colorScheme="orange" size="lg" borderRadius="xl" px={6}>
                          Audio
                        </Button>
                        {isComposerExpanded && (
                          <Button leftIcon={<Clock size={20} />} variant="ghost" colorScheme="gray" size="md" onClick={onScheduleOpen}>
                            Schedule
                          </Button>
                        )}
                      </HStack>
                      <HStack spacing={4}>
                        {isComposerExpanded && newPost.trim() && (
                          <Text fontSize="sm" color="gray.500">
                            {newPost.length}/2200 characters
                          </Text>
                        )}
                        <Button 
                          colorScheme="blue" onClick={addPost} isDisabled={!newPost.trim()}
                          size={isComposerExpanded ? "xl" : "lg"} borderRadius="2xl"
                          px={isComposerExpanded ? 12 : 8} py={isComposerExpanded ? 8 : 6}
                          shadow="lg" _hover={{ transform: "translateY(-2px)", shadow: "xl" }}
                          transition="all 0.3s" leftIcon={<Sparkles size={20} />} fontWeight="700"
                        >
                          {isComposerExpanded ? "Publish Post" : "Post"}
                        </Button>
                      </HStack>
                    </HStack>
                    
                    {isComposerExpanded && newPost.trim() && (
                      <Box p={4} bg="blue.50" borderRadius="xl" border="1px solid" borderColor="blue.200">
                        <Text fontSize="sm" fontWeight="600" color="blue.800" mb={2}>Preview:</Text>
                        <Text fontSize="sm" color="blue.700">{newPost.substring(0, 150)}{newPost.length > 150 ? '...' : ''}</Text>
                      </Box>
                    )}
                  </VStack>
                </CardBody>
              </Card>

              {/* PERFECT 3-Tab System */}
              <Tabs index={activeTab} onChange={setActiveTab} variant="unstyled" mb={10}>
                <TabList 
                  bg={surface} borderRadius="3xl" p={3} shadow="xl" border="1px solid" borderColor={borderCol} mb={10}
                >
                  <Tab 
                    _selected={{ 
                      bg: "linear-gradient(135deg, #3b82f6, #1d4ed8)", 
                      color: "white", 
                      shadow: "xl",
                      transform: "scale(1.05)"
                    }}
                    borderRadius="2xl" fontWeight="800" px={10} py={6} mx={2} transition="all 0.3s" fontSize="lg"
                  >
                    <HStack spacing={3}>
                      <FileText size={20} />
                      <Text>My Posts ({posts.length})</Text>
                    </HStack>
                  </Tab>
                  <Tab 
                    _selected={{ 
                      bg: "linear-gradient(135deg, #f59e0b, #d97706)", 
                      color: "white", 
                      shadow: "xl",
                      transform: "scale(1.05)"
                    }}
                    borderRadius="2xl" fontWeight="800" px={10} py={6} mx={2} transition="all 0.3s" fontSize="lg"
                  >
                    <HStack spacing={3}>
                      <Trophy size={20} />
                      <Text>Achievements ({achievements.length})</Text>
                    </HStack>
                  </Tab>
                  <Tab 
                    _selected={{ 
                      bg: "linear-gradient(135deg, #10b981, #059669)", 
                      color: "white", 
                      shadow: "xl",
                      transform: "scale(1.05)"
                    }}
                    borderRadius="2xl" fontWeight="800" px={10} py={6} mx={2} transition="all 0.3s" fontSize="lg"
                  >
                    <HStack spacing={3}>
                      <Zap size={20} />
                      <Text>Updates ({updates.length})</Text>
                    </HStack>
                  </Tab>
                </TabList>

                <TabPanels>
                  <TabPanel p={0}>
                    <VStack spacing={10}>
                      {posts.length === 0 ? (
                        <Card bg={surface} border="3px dashed" borderColor={borderCol} w="full" borderRadius="3xl">
                          <CardBody textAlign="center" py={24}>
                            <VStack spacing={10}>
                              <Box color="gray.300"><FileText size={100} /></Box>
                              <VStack spacing={6}>
                                <Heading size="2xl" color="gray.600">Ready to share your story?</Heading>
                                <Text color="gray.500" maxW="600px" fontSize="xl" lineHeight="tall">
                                  Use the composer above to share achievements, updates, and company news with your network.
                                </Text>
                              </VStack>
                            </VStack>
                          </CardBody>
                        </Card>
                      ) : (
                        posts.sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0))
                             .map((post) => <PostCard key={post.id} post={post} />)
                      )}
                    </VStack>
                  </TabPanel>

                  <TabPanel p={0}>
                    <VStack spacing={10}>
                      {achievements.length === 0 ? (
                        <Card bg="yellow.50" border="3px dashed" borderColor="yellow.300" w="full" borderRadius="3xl">
                          <CardBody textAlign="center" py={24}>
                            <VStack spacing={10}>
                              <Box color="yellow.400"><Trophy size={100} /></Box>
                              <VStack spacing={6}>
                                <Heading size="2xl" color="yellow.600">No achievements yet</Heading>
                                <Text color="yellow.600" maxW="600px" fontSize="xl">
                                  Share your major milestones, awards, recognitions, and success stories!
                                </Text>
                              </VStack>
                            </VStack>
                          </CardBody>
                        </Card>
                      ) : (
                        achievements.map((post) => <PostCard key={post.id} post={post} />)
                      )}
                    </VStack>
                  </TabPanel>

                  <TabPanel p={0}>
                    <VStack spacing={10}>
                      {updates.length === 0 ? (
                        <Card bg="blue.50" border="3px dashed" borderColor="blue.300" w="full" borderRadius="3xl">
                          <CardBody textAlign="center" py={24}>
                            <VStack spacing={10}>
                              <Box color="blue.400"><Zap size={100} /></Box>
                              <VStack spacing={6}>
                                <Heading size="2xl" color="blue.600">No updates yet</Heading>
                                <Text color="blue.600" maxW="600px" fontSize="xl">
                                  Keep your audience engaged with product updates, company news, and behind-the-scenes content!
                                </Text>
                              </VStack>
                            </VStack>
                          </CardBody>
                        </Card>
                      ) : (
                        updates.map((post) => <PostCard key={post.id} post={post} />)
                      )}
                    </VStack>
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </GridItem>

            {/* 🎯 Enhanced Right Sidebar */}
            <GridItem>
              <VStack spacing={10} align="stretch" position="sticky" top="200px">
                {/* About Section */}
                <Card bg={surface} border="1px solid" borderColor={borderCol} shadow="xl" borderRadius="3xl">
                  <CardHeader>
                    <HStack justify="space-between">
                      <Heading size="lg" fontWeight="800">About Us</Heading>
                      <IconButton aria-label="Edit about" icon={<Edit3 size={18} />} variant="ghost" size="md" borderRadius="full" />
                    </HStack>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={6} align="stretch">
                      <Text lineHeight="tall" color="gray.700" fontSize="md" fontWeight="500">
                        {company.description}
                      </Text>
                      <VStack align="start" spacing={4}>
                        <HStack>
                          <Text fontWeight="800" color="gray.800">Industry:</Text>
                          <Badge colorScheme="blue" size="lg" px={3} py={1} borderRadius="full" fontWeight="700">
                            {company.industry}
                          </Badge>
                        </HStack>
                        <HStack>
                          <Text fontWeight="800" color="gray.800">Stage:</Text>
                          <Badge colorScheme="purple" size="lg" px={3} py={1} borderRadius="full" fontWeight="700">
                            {company.stage}
                          </Badge>
                        </HStack>
                        <HStack>
                          <Text fontWeight="800" color="gray.800">Team:</Text>
                          <Text color="gray.600" fontWeight="600">{company.size}</Text>
                        </HStack>
                      </VStack>
                    </VStack>
                  </CardBody>
                </Card>

                {/* 📊 DEDICATED ANALYTICS SECTION */}
                <Card bg={surface} border="1px solid" borderColor={borderCol} shadow="xl" borderRadius="3xl">
                  <CardHeader>
                    <HStack justify="space-between">
                      <Heading size="lg" fontWeight="800">Analytics</Heading>
                      <Badge colorScheme="green" variant="solid" borderRadius="full" px={3} py={1}>LIVE</Badge>
                    </HStack>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={6}>
                      <SimpleGrid columns={2} spacing={6} w="full">
                        <VStack spacing={2}>
                          <Text fontSize="3xl" fontWeight="900" color="blue.600">18.7K</Text>
                          <Text fontSize="xs" color="gray.500" textAlign="center" fontWeight="700">Profile Views</Text>
                          <Badge colorScheme="green" variant="subtle" fontSize="xs">+32%</Badge>
                        </VStack>
                        <VStack spacing={2}>
                          <Text fontSize="3xl" fontWeight="900" color="green.600">45.2K</Text>
                          <Text fontSize="xs" color="gray.500" textAlign="center" fontWeight="700">Post Reach</Text>
                          <Badge colorScheme="green" variant="subtle" fontSize="xs">+28%</Badge>
                        </VStack>
                        <VStack spacing={2}>
                          <Text fontSize="3xl" fontWeight="900" color="purple.600">3.8K</Text>
                          <Text fontSize="xs" color="gray.500" textAlign="center" fontWeight="700">Engagements</Text>
                          <Badge colorScheme="green" variant="subtle" fontSize="xs">+45%</Badge>
                        </VStack>
                        <VStack spacing={2}>
                          <Text fontSize="3xl" fontWeight="900" color="orange.600">12.4K</Text>
                          <Text fontSize="xs" color="gray.500" textAlign="center" fontWeight="700">Total Reach</Text>
                          <Badge colorScheme="green" variant="subtle" fontSize="xs">+25%</Badge>
                        </VStack>
                      </SimpleGrid>
                      
                      <Box w="full">
                        <HStack justify="space-between" mb={2}>
                          <Text fontWeight="700" fontSize="sm">Engagement Rate</Text>
                          <Text fontWeight="700" fontSize="sm" color="green.600">8.4%</Text>
                        </HStack>
                        <Progress value={84} colorScheme="green" borderRadius="full" h={3} />
                      </Box>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Quick Actions */}
                <Card bg={surface} border="1px solid" borderColor={borderCol} shadow="xl" borderRadius="3xl">
                  <CardHeader>
                    <Heading size="lg" fontWeight="800">Quick Actions</Heading>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={5}>
                      <Button variant="outline" size="lg" w="full" leftIcon={<Lightbulb size={20} />}
                        borderRadius="2xl" py={6} fontWeight="700" _hover={{ transform: "translateY(-2px)" }}>
                        Content Ideas
                      </Button>
                      <Button variant="outline" size="lg" w="full" leftIcon={<Users size={20} />}
                        borderRadius="2xl" py={6} fontWeight="700" _hover={{ transform: "translateY(-2px)" }}>
                        Invite Team
                      </Button>
                      <Button variant="outline" size="lg" w="full" leftIcon={<Rocket size={20} />}
                        borderRadius="2xl" py={6} fontWeight="700" _hover={{ transform: "translateY(-2px)" }}>
                        Growth Tools
                      </Button>
                      <Button variant="outline" size="lg" w="full" leftIcon={<Target size={20} />}
                        borderRadius="2xl" py={6} fontWeight="700" _hover={{ transform: "translateY(-2px)" }}>
                        Partnerships
                      </Button>
                    </VStack>
                  </CardBody>
                </Card>
              </VStack>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      {/* Enhanced Messages Modal */}
      <Modal isOpen={isMessagesOpen} onClose={onMessagesClose} size="6xl">
        <ModalOverlay bg="blackAlpha.400" backdropFilter="blur(15px)" />
        <ModalContent maxW="1400px" h="800px" borderRadius="3xl" shadow="2xl">
          <ModalHeader>
            <HStack>
              <MessageSquare size={28} color="#3b82f6" />
              <Text fontWeight="900" fontSize="2xl">Messages</Text>
              <Badge colorScheme="green" variant="solid" ml={3} px={3} py={1} borderRadius="full" fontWeight="800">
                {unreadMessages} new
              </Badge>
              {highPriorityMessages > 0 && (
                <Badge colorScheme="red" variant="solid" px={3} py={1} borderRadius="full" fontWeight="800">
                  {highPriorityMessages} urgent
                </Badge>
              )}
            </HStack>
          </ModalHeader>
          <ModalCloseButton size="lg" />
          <ModalBody p={0}>
            <Grid templateColumns="400px 1fr" h="full">
              <VStack align="stretch" spacing={0} borderRight="1px solid" borderColor={borderCol} bg="gray.50">
                <Box p={8} borderBottom="1px solid" borderColor={borderCol}>
                  <InputGroup>
                    <Input placeholder="Search messages..." borderRadius="2xl" size="lg" />
                    <InputRightElement><Search size={18} color="gray.400" /></InputRightElement>
                  </InputGroup>
                </Box>
                <Box flex={1} overflowY="auto">
                  {messages.map((message) => (
                    <Box key={message.id} p={8} borderBottom="1px solid" borderColor={borderCol}
                      bg={message.isRead ? "transparent" : message.priority === 'high' ? "red.50" : "blue.50"}
                      _hover={{ bg: "white", transform: "translateX(6px)" }}
                      cursor="pointer" transition="all 0.3s"
                    >
                      <HStack spacing={5} align="start">
                        <Avatar size="lg" name={message.sender}>{message.avatar}</Avatar>
                        <VStack align="start" spacing={3} flex={1} minW={0}>
                          <HStack justify="space-between" w="full">
                            <Text fontWeight={message.isRead ? "600" : "900"} fontSize="md" noOfLines={1}>
                              {message.sender}
                            </Text>
                            <VStack spacing={1} align="end">
                              <Text fontSize="sm" color="gray.500" fontWeight="600">
                                {formatTimeAgo(message.timestamp)}
                              </Text>
                              {message.priority === 'high' && (
                                <Badge colorScheme="red" variant="solid" fontSize="xs">URGENT</Badge>
                              )}
                            </VStack>
                          </HStack>
                          <Text fontSize="sm" color="gray.600" noOfLines={2} lineHeight="short" fontWeight="500">
                            {message.content}
                          </Text>
                        </VStack>
                        {!message.isRead && (
                          <Box w={4} h={4} bg={message.priority === 'high' ? "red.500" : "blue.500"} borderRadius="full" />
                        )}
                      </HStack>
                    </Box>
                  ))}
                </Box>
              </VStack>
              
              <VStack align="stretch" spacing={0} h="full" bg="white">
                <Box p={8} borderBottom="1px solid" borderColor={borderCol}>
                  <Text color="gray.500" textAlign="center" fontWeight="600" fontSize="lg">
                    Select a conversation to start messaging
                  </Text>
                </Box>
                <Box flex={1} display="flex" alignItems="center" justifyContent="center">
                  <VStack spacing={4} color="gray.400">
                    <MessageSquare size={64} />
                    <Text fontSize="lg" fontWeight="600">Choose a conversation</Text>
                  </VStack>
                </Box>
              </VStack>
            </Grid>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Schedule Post Modal */}
      <Modal isOpen={isScheduleOpen} onClose={onScheduleClose} size="xl">
        <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
        <ModalContent borderRadius="3xl" shadow="2xl">
          <ModalHeader>
            <HStack>
              <Clock size={24} color="#3b82f6" />
              <Text fontWeight="700">Schedule Post</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <VStack spacing={6} align="stretch">
              <Text color="gray.600">Coming soon! Schedule your posts for optimal engagement times.</Text>
              <Button colorScheme="blue" borderRadius="xl">Notify When Ready</Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
