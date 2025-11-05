import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import StreetCard from './StreetCard';
// import './StreetDetail.css';

const Dashboard = () => {
  const [streets, setStreets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStreets();
  }, []);

  const loadStreets = async () => {
    try {
      const streetsData = await api.getStreets();
      setStreets(streetsData);
    } catch (error) {
      console.error('Error loading streets:', error);
    } finally {
      setLoading(false);
    }
  };

  // Расчет общей статистики
  const totalStats = streets.reduce((acc, street) => ({
    totalLights: acc.totalLights + street.total_lights,
    workingLights: acc.workingLights + street.working_lights,
    brokenLights: acc.brokenLights + street.broken_lights
  }), { totalLights: 0, workingLights: 0, brokenLights: 0 });

  const overallEfficiency = totalStats.totalLights > 0 
    ? Math.round((totalStats.workingLights / totalStats.totalLights) * 100)
    : 0;

  // Функция для определения уровня эффективности
  const getEfficiencyLevel = (efficiency) => {
    if (efficiency >= 80) return 'high';
    if (efficiency >= 50) return 'medium';
    return 'low';
  };

  // Функция для определения статуса улицы
  const getStreetStatus = (street) => {
    const efficiency = street.total_lights > 0 
      ? (street.working_lights / street.total_lights) * 100
      : 0;
    if (efficiency >= 80) return 'success';
    if (efficiency >= 50) return 'warning';
    return 'error';
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Загрузка данных...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Заголовок с градиентом */}
      <div className="dashboard-header">
        <h1>🚦 Уличное освещение</h1>
        <p className="dashboard-subtitle">Система управления уличным освещением</p>
      </div>

      {/* Основная статистика */}
      <div className="overview-stats">
        <div className="stat-card gradient">
          <span className="stat-number">{totalStats.totalLights}</span>
          <div className="stat-label">Всего фонарей</div>
        </div>
        <div className="stat-card">
          <span className="stat-number working">{totalStats.workingLights}</span>
          <div className="stat-label">Работают</div>
        </div>
        <div className="stat-card">
          <span className="stat-number broken">{totalStats.brokenLights}</span>
          <div className="stat-label">Неисправны</div>
        </div>
        <div className="stat-card">
          <span className="stat-number">{overallEfficiency}%</span>
          <div className="stat-label">Эффективность</div>
          <div className="progress-bar mini">
            <div 
              className={`progress-fill ${getEfficiencyLevel(overallEfficiency)}`}
              style={{ width: `${overallEfficiency}%` }}
            />
          </div>
        </div>
      </div>

      {/* Список улиц */}
      <div className="streets-section">
        <h3 className="section-title">
          <span className="section-icon">📊</span>
          Улицы города
        </h3>
        
        <div className="streets-grid">
          {streets.map(street => {
            const streetEfficiency = street.total_lights > 0 
              ? Math.round((street.working_lights / street.total_lights) * 100)
              : 0;
            
            return (
              <div 
                key={street.id} 
                className={`street-card ${getStreetStatus(street)}`}
                onClick={() => window.location.href = `/street/${street.id}`}
              >
                {/* Заголовок карточки */}
                <div className="street-card-header">
                  <h4 className="street-name">{street.name}</h4>
                  <span className={`street-status ${street.auto_schedule.enabled ? 'auto' : 'manual'}`}>
                    {street.auto_schedule.enabled ? 'АВТО' : 'РУЧНОЙ'}
                  </span>
                </div>

                {/* Прогресс бар эффективности */}
                <div className="street-progress">
                  <div className="progress-info">
                    <span className="progress-label">Эффективность</span>
                    <span className="progress-value">{streetEfficiency}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className={`progress-fill ${getEfficiencyLevel(streetEfficiency)}`}
                      style={{ width: `${streetEfficiency}%` }}
                    />
                  </div>
                </div>

                {/* Статистика фонарей */}
                <div className="street-stats">
                  <div className="stat-item">
                    <div className="stat-value working">
                      {street.working_lights}/{street.total_lights}
                    </div>
                    <div className="stat-label">Работают</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value broken">{street.broken_lights}</div>
                    <div className="stat-label">Неисправны</div>
                  </div>
                </div>

                {/* Информация о расписании */}
                {street.auto_schedule.enabled && (
                  <div className="schedule-info">
                    <div className="schedule-text">
                      <span className="schedule-icon">⏰</span>
                      Авто: {street.auto_schedule.on_time} - {street.auto_schedule.off_time}
                    </div>
                  </div>
                )}

                {!street.auto_schedule.enabled && (
                  <div className="schedule-info manual">
                    <div className="schedule-text">
                      <span className="schedule-icon">👆</span>
                      Ручное управление
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Если нужно оставить старый StreetCard компонент, раскомментируйте: */}
      {/* 
      <div className="streets-grid-legacy">
        {streets.map(street => (
          <StreetCard key={street.id} street={street} />
        ))}
      </div>
      */}
    </div>
  );
};

export default Dashboard;