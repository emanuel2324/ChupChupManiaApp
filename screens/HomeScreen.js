import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const HomeScreen = ({ navigation }) => {
  const sabores = [
    { nome: 'Morango', cor: ['#FF6B6B', '#FF8E8E'], emoji: '🍓' },
    { nome: 'Uva', cor: ['#9B59B6', '#BB6BD9'], emoji: '🍇' },
    { nome: 'Coco', cor: ['#2ECC71', '#58D68D'], emoji: '🥥' },
    { nome: 'Chocolate', cor: ['#D35400', '#E67E22'], emoji: '🍫' },
  ];

  return (
    <LinearGradient
      colors={['#FF6B35', '#F7931E', '#FFD93D']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Bem-vindo à</Text>
          <Text style={styles.appName}>Chup Chup Mania!</Text>
          <Text style={styles.subtitle}>Os melhores geladinhos da cidade</Text>
        </View>

        {/* Pontos do usuário */}
        <View style={styles.pointsContainer}>
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.7)']}
            style={styles.pointsCard}
          >
            <Text style={styles.pointsTitle}>Seus Pontos</Text>
            <Text style={styles.pointsValue}>150 pontos</Text>
            <Text style={styles.pointsSubtitle}>Faltam 50 para um geladinho grátis!</Text>
          </LinearGradient>
        </View>

        {/* Sabores */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nossos Sabores</Text>
          <View style={styles.saboresGrid}>
            {sabores.map((sabor, index) => (
              <TouchableOpacity key={index} style={styles.saborCard}>
                <LinearGradient
                  colors={sabor.cor}
                  style={styles.saborGradient}
                >
                  <Text style={styles.saborEmoji}>{sabor.emoji}</Text>
                  <Text style={styles.saborNome}>{sabor.nome}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Ações rápidas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#E91E63', '#FF6B35']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionEmoji}>🛒</Text>
              <Text style={styles.actionText}>Fazer Pedido</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#9C27B0', '#E91E63']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionEmoji}>🎁</Text>
              <Text style={styles.actionText}>Trocar Pontos</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#2196F3', '#00BCD4']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionEmoji}>❤️</Text>
              <Text style={styles.actionText}>Doar Pontos</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Promoção */}
        <View style={styles.promoContainer}>
          <LinearGradient
            colors={['rgba(233, 30, 99, 0.9)', 'rgba(255, 107, 53, 0.9)']}
            style={styles.promoCard}
          >
            <Text style={styles.promoTitle}>🎉 Promoção Especial!</Text>
            <Text style={styles.promoText}>
              Pontos em dobro às sextas-feiras!
            </Text>
          </LinearGradient>
        </View>
      </ScrollView>

      {/* Botão de logout */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  welcomeText: {
    fontSize: 20,
    color: '#FFF',
    fontWeight: '500',
  },
  appName: {
    fontSize: 32,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFF',
    opacity: 0.9,
  },
  pointsContainer: {
    marginBottom: 30,
  },
  pointsCard: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  pointsTitle: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    marginBottom: 5,
  },
  pointsValue: {
    fontSize: 36,
    color: '#E91E63',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  pointsSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  saboresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  saborCard: {
    width: '48%',
    marginBottom: 15,
  },
  saborGradient: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  saborEmoji: {
    fontSize: 30,
    marginBottom: 10,
  },
  saborNome: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: 'bold',
  },
  actionButton: {
    marginBottom: 15,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
  },
  actionEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  actionText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: 'bold',
  },
  promoContainer: {
    marginBottom: 30,
  },
  promoCard: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  promoTitle: {
    fontSize: 20,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  promoText: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
  },
  logoutButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});

export default HomeScreen;

