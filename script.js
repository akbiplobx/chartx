const data1 = {
  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
  datasets: [{
    label: 'Looping tension',
    data: [65, 59, 80, 81, 26, 55, 40],
    fill: false,
    borderColor: 'rgb(75, 192, 192)',
  }]
};
const config1 = {
  type: 'line',
  data: data1,
  options: {
    animations: {
      tension: {
        duration: 1000,
        easing: 'linear',
        from: 1,
        to: 0,
        loop: true
      }
    },
    scales: {
  y: {
    min: 20,
    max: 90
  },
 x: {
  ticks: {
    maxRotation: 0,
    minRotation: 0,
    autoSkip: false  
  }
}
}
  }
};
new Chart(document.getElementById('myChart1'),config1) 

// ============================
const data2 = {
  labels: [
    'Red',
    'Blue',
    'Yellow'
  ],
  datasets: [{
    label: 'My First Dataset',
    data: [300, 50, 100, 70],
    backgroundColor: [
      'red',
      'green',
      'blue',
      '#7F00FF'
    ],
    hoverOffset: 4
  }]
};
const config2 = {
  type: 'doughnut',
  data: data2,
};

new Chart(document.getElementById('myChart2'), config2) 
// ==========================
const data3 = {
  labels: [
    'Red',
    'Green',
    'Yellow',
    'Grey',
    'Blue'
  ],
  datasets: [{
    label: 'My First Dataset',
    data: [11, 16, 7, 3, 14],
    backgroundColor: [
      'red',
      'green',
      'orange',
      '#7F00FF',
      'blue'
    ]
  }]
};
const config3 = {
  type: 'polarArea',
  data: data3,
  options: {}
};
new Chart(document.getElementById('myChart3') , config3)